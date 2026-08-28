<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Assessment;
use App\Services\AssessmentCalculationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class AssessmentController extends Controller
{
    public function page(): Response
    {
        return Inertia::render('assessment');
    }

    public function stressPage(): Response
    {
        return Inertia::render('stress-ai');
    }

    public function index(Request $request): JsonResponse
    {
        return response()->json(DB::table('assessments')->leftJoin('tkmi_results', 'tkmi_results.assessment_id', '=', 'assessments.id')->where('assessments.organization_id', $request->user()->organization_id)->select('assessments.*', 'tkmi_results.score', 'tkmi_results.rating')->latest('assessments.created_at')->get());
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate(['assessment_period_id' => ['required', 'exists:assessment_periods,id']]);
        abort_unless($request->user()->organization()->whereHas('assessmentPeriods', fn ($query) => $query->whereKey($data['assessment_period_id']))->exists(), 422);
        $assessment = Assessment::create(['organization_id' => $request->user()->organization_id, 'assessment_period_id' => $data['assessment_period_id'], 'created_by' => $request->user()->id, 'status' => 'draft']);

        return response()->json($assessment, 201);
    }

    public function calculate(Assessment $assessment, Request $request, AssessmentCalculationService $service): JsonResponse
    {
        abort_unless($assessment->organization_id === $request->user()->organization_id, 404);
        abort_unless(in_array($assessment->status, ['draft', 'calculated'], true), 422);

        return response()->json($service->calculate($assessment->id));
    }

    public function submit(Assessment $assessment, Request $request): JsonResponse
    {
        abort_unless($assessment->organization_id === $request->user()->organization_id, 404);
        abort_unless($assessment->status === 'calculated', 422);
        $workflow = DB::table('workflow_steps')
            ->join('assessment_periods', 'assessment_periods.regulatory_version_id', '=', 'workflow_steps.regulatory_version_id')
            ->where('assessment_periods.id', $assessment->assessment_period_id)
            ->where('workflow_steps.is_required', true)
            ->orderBy('workflow_steps.step_order')
            ->first('workflow_steps.*');
        DB::transaction(function () use ($assessment, $workflow): void {
            $assessment->update(['status' => $workflow ? 'in_review' : 'submitted', 'submitted_at' => now()]);
            if ($workflow) {
                DB::table('approvals')->insert(['assessment_id' => $assessment->id, 'workflow_step_id' => $workflow->id, 'status' => 'pending', 'created_at' => now(), 'updated_at' => now()]);
            }
        });

        return response()->json($assessment->fresh());
    }

    public function approve(Assessment $assessment, Request $request): JsonResponse
    {
        abort_unless($assessment->organization_id === $request->user()->organization_id, 404);
        abort_unless(in_array($assessment->status, ['submitted', 'in_review'], true), 422);
        $step = DB::table('approvals')->where('assessment_id', $assessment->id)->where('status', 'pending')->orderBy('id')->first();
        if ($step?->workflow_step_id) {
            $workflow = DB::table('workflow_steps')->where('id', $step->workflow_step_id)->first();
            abort_unless($workflow && $request->user()->roles()->where('roles.organization_id', $request->user()->organization_id)->where('roles.slug', $workflow->required_role)->exists(), 403);
        }
        DB::transaction(function () use ($assessment, $request): void {
            $pending = DB::table('approvals')->where('assessment_id', $assessment->id)->where('status', 'pending')->orderBy('id')->first();
            if ($pending) {
                DB::table('approvals')->where('id', $pending->id)->update(['approver_id' => $request->user()->id, 'status' => 'approved', 'acted_at' => now(), 'updated_at' => now()]);
            } else {
                DB::table('approvals')->insert(['assessment_id' => $assessment->id, 'approver_id' => $request->user()->id, 'status' => 'approved', 'acted_at' => now(), 'created_at' => now(), 'updated_at' => now()]);
            }
            $next = DB::table('workflow_steps')->join('assessment_periods', 'assessment_periods.regulatory_version_id', '=', 'workflow_steps.regulatory_version_id')->where('assessment_periods.id', $assessment->assessment_period_id)->where('workflow_steps.is_required', true)->whereNotExists(fn ($query) => $query->select(DB::raw(1))->from('approvals')->whereColumn('approvals.workflow_step_id', 'workflow_steps.id')->where('approvals.assessment_id', $assessment->id))->orderBy('workflow_steps.step_order')->first('workflow_steps.*');
            if ($next) {
                DB::table('approvals')->insert(['assessment_id' => $assessment->id, 'workflow_step_id' => $next->id, 'status' => 'pending', 'created_at' => now(), 'updated_at' => now()]);
                $assessment->update(['status' => 'in_review']);
            } else {
                $assessment->update(['status' => 'locked', 'approved_at' => now(), 'locked_at' => now()]);
            }
        });

        return response()->json($assessment->fresh());
    }

    public function reject(Assessment $assessment, Request $request): JsonResponse
    {
        abort_unless($assessment->organization_id === $request->user()->organization_id, 404);
        abort_unless(in_array($assessment->status, ['submitted', 'in_review'], true), 422);
        $data = $request->validate(['notes' => ['required', 'string', 'max:2000']]);
        $pending = DB::table('approvals')->where('assessment_id', $assessment->id)->where('status', 'pending')->orderBy('id')->first();
        DB::transaction(function () use ($assessment, $request, $data, $pending): void {
            if ($pending) {
                DB::table('approvals')->where('id', $pending->id)->update(['approver_id' => $request->user()->id, 'status' => 'rejected', 'notes' => $data['notes'], 'acted_at' => now(), 'updated_at' => now()]);
            } else {
                DB::table('approvals')->insert(['assessment_id' => $assessment->id, 'approver_id' => $request->user()->id, 'status' => 'rejected', 'notes' => $data['notes'], 'acted_at' => now(), 'created_at' => now(), 'updated_at' => now()]);
            }
            $assessment->update(['status' => 'calculated']);
        });

        return response()->json($assessment->fresh());
    }

    public function results(Assessment $assessment, Request $request): JsonResponse
    {
        abort_unless($assessment->organization_id === $request->user()->organization_id, 404);

        return response()->json(['assessment' => $assessment, 'kri_results' => $assessment->kriResults, 'risk_results' => $assessment->riskResults()->with('riskType')->get(), 'factor_results' => $assessment->factorResults, 'tkmi_result' => $assessment->tkmiResult, 'approvals' => $assessment->approvals()->latest()->get()]);
    }
}
