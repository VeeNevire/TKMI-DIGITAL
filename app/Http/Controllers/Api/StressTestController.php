<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Assessment;
use App\Models\StressRun;
use App\Services\RiskAnalystService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class StressTestController extends Controller
{
    public function index(Assessment $assessment, Request $request): JsonResponse
    {
        $this->ensureOrganization($assessment, $request);

        return response()->json($assessment->stressRuns()->latest()->get());
    }

    public function run(Assessment $assessment, Request $request): JsonResponse
    {
        $this->ensureOrganization($assessment, $request);
        abort_unless(in_array($assessment->status, ['calculated', 'submitted', 'locked'], true), 422, 'Assessment harus sudah dihitung.');

        $data = $request->validate([
            'risk_score_delta' => ['sometimes', 'array'],
            'risk_score_delta.*' => ['numeric', 'min:-4', 'max:4'],
            'factor_score_delta' => ['sometimes', 'array'],
            'factor_score_delta.*' => ['numeric', 'min:-4', 'max:4'],
        ]);

        $riskResults = DB::table('risk_results')
            ->join('risk_types', 'risk_types.id', '=', 'risk_results.risk_type_id')
            ->where('assessment_id', $assessment->id)
            ->select('risk_types.code', 'risk_types.name', 'risk_results.score', 'risk_results.weight')
            ->get();

        $riskDelta = $data['risk_score_delta'] ?? [];
        $riskItems = $riskResults->map(function ($risk) use ($riskDelta): array {
            $base = (float) ($risk->score ?? 0);
            $delta = (float) ($riskDelta[$risk->code] ?? 0);

            return ['code' => $risk->code, 'name' => $risk->name, 'base_score' => $base, 'delta' => $delta, 'stress_score' => round(max(1, min(5, $base + $delta)), 4)];
        })->values();

        $baseScore = (float) ($assessment->tkmiResult?->score ?? $riskResults->avg('score') ?? 0);
        $stressScore = $riskItems->avg('stress_score') ?? $baseScore;
        $result = ['base_score' => round($baseScore, 4), 'stress_score' => round($stressScore, 4), 'score_delta' => round($stressScore - $baseScore, 4), 'rating' => $this->rating($stressScore), 'risk_results' => $riskItems, 'assessment_unchanged' => true];

        $run = StressRun::create(['assessment_id' => $assessment->id, 'created_by' => $request->user()->id, 'status' => 'completed', 'input' => $data, 'result' => $result]);

        return response()->json($run->fresh(), 201);
    }

    public function analyze(Assessment $assessment, Request $request, RiskAnalystService $analyst): JsonResponse
    {
        $this->ensureOrganization($assessment, $request);
        $result = $assessment->tkmiResult;
        $risks = DB::table('risk_results')->join('risk_types', 'risk_types.id', '=', 'risk_results.risk_type_id')->where('assessment_id', $assessment->id)->orderByDesc('risk_results.score')->select('risk_types.code', 'risk_types.name', 'risk_results.score')->get();

        return response()->json([...$analyst->analyze($result, $risks), 'assessment_id' => $assessment->id]);
    }

    private function ensureOrganization(Assessment $assessment, Request $request): void
    {
        abort_unless($assessment->organization_id === $request->user()->organization_id, 404);
    }

    /**
     * Same rating scale as AssessmentCalculationService's default (watch limit 1.5 / max 2.0),
     * so a stress-tested score reads on the same "Peringkat" scale as the real assessment.
     */
    private function rating(float $score): string
    {
        return match (true) {
            $score <= 1.5 => 'Peringkat 1 (Sehat)',
            $score <= 2.0 => 'Peringkat 2 (Pengawasan)',
            default => 'Peringkat 3 (Perlu Tindakan)',
        };
    }
}
