<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AssessmentPeriod;
use App\Models\RegulatoryVersion;
use App\Models\RiskType;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class AdminConfigurationController extends Controller
{
    public function page(): InertiaResponse
    {
        return Inertia::render('configuration');
    }

    public function regulatoryPage(): InertiaResponse
    {
        return Inertia::render('regulatory');
    }

    public function calculationPage(): InertiaResponse
    {
        return Inertia::render('calculation-configuration');
    }

    public function index(Request $request): JsonResponse
    {
        $organizationId = $request->user()->organization_id;

        return response()->json([
            'regulatory_versions' => RegulatoryVersion::where('organization_id', $organizationId)->latest()->get(),
            'assessment_periods' => AssessmentPeriod::where('organization_id', $organizationId)->latest('ends_at')->get(),
            'risk_types' => RiskType::where('organization_id', $organizationId)->orderBy('sort_order')->with('kriDefinitions')->get(),
            'rules' => DB::table('rule_versions')->join('kri_definitions', 'kri_definitions.id', '=', 'rule_versions.kri_definition_id')->join('risk_types', 'risk_types.id', '=', 'kri_definitions.risk_type_id')->where('risk_types.organization_id', $organizationId)->select('rule_versions.*', 'kri_definitions.code as kri_code', 'kri_definitions.name as kri_name')->latest('rule_versions.created_at')->get(),
            'weights' => DB::table('weight_configs')->join('regulatory_versions', 'regulatory_versions.id', '=', 'weight_configs.regulatory_version_id')->where('regulatory_versions.organization_id', $organizationId)->select('weight_configs.*')->latest('weight_configs.created_at')->get(),
            'workflow_steps' => DB::table('workflow_steps')->join('regulatory_versions', 'regulatory_versions.id', '=', 'workflow_steps.regulatory_version_id')->where('regulatory_versions.organization_id', $organizationId)->select('workflow_steps.*')->orderBy('step_order')->get(),
        ]);
    }

    public function storeRegulatoryVersion(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'], 'version' => ['required', 'string', 'max:100'],
            'effective_from' => ['required', 'date'], 'effective_to' => ['nullable', 'date', 'after_or_equal:effective_from'],
            'settings_json' => ['nullable', 'array'],
        ]);
        $version = RegulatoryVersion::create([...$data, 'organization_id' => $request->user()->organization_id, 'created_by' => $request->user()->id]);

        return response()->json($version, 201);
    }

    public function storePeriod(Request $request): JsonResponse
    {
        $data = $request->validate([
            'regulatory_version_id' => ['required', 'exists:regulatory_versions,id'], 'name' => ['required', 'string', 'max:255'],
            'starts_at' => ['required', 'date'], 'ends_at' => ['required', 'date', 'after_or_equal:starts_at'],
        ]);
        abort_unless(RegulatoryVersion::where('id', $data['regulatory_version_id'])->where('organization_id', $request->user()->organization_id)->exists(), 422);
        $period = AssessmentPeriod::create([...$data, 'organization_id' => $request->user()->organization_id, 'status' => 'open']);

        return response()->json($period, 201);
    }

    public function storeRisk(Request $request): JsonResponse
    {
        $data = $request->validate([
            'code' => ['required', 'string', 'max:50'], 'name' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:100'], 'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);
        $risk = RiskType::create([...$data, 'organization_id' => $request->user()->organization_id, 'is_active' => true]);

        return response()->json($risk, 201);
    }

    public function updateRisk(Request $request, int $risk): JsonResponse
    {
        $data = $request->validate(['code' => ['required', 'string', 'max:50'], 'name' => ['required', 'string', 'max:255'], 'category' => ['required', 'string', 'max:100'], 'sort_order' => ['nullable', 'integer', 'min:0']]);
        $updated = DB::table('risk_types')->where('id', $risk)->where('organization_id', $request->user()->organization_id)->update([...$data, 'updated_at' => now()]);
        abort_unless($updated, 404);

        return response()->json(DB::table('risk_types')->find($risk));
    }

    public function deactivateRisk(Request $request, int $risk): JsonResponse
    {
        $updated = DB::table('risk_types')->where('id', $risk)->where('organization_id', $request->user()->organization_id)->update(['is_active' => false, 'updated_at' => now()]);
        abort_unless($updated, 404);

        return response()->json(['message' => 'Risk type deactivated']);
    }

    public function storeKri(Request $request): JsonResponse
    {
        $data = $request->validate(['risk_type_id' => ['required', 'exists:risk_types,id'], 'code' => ['required', 'string', 'max:100'], 'name' => ['required', 'string', 'max:255'], 'description' => ['nullable', 'string'], 'unit' => ['nullable', 'string', 'max:50'], 'direction' => ['nullable', 'string', 'max:50']]);
        abort_unless(DB::table('risk_types')->where('id', $data['risk_type_id'])->where('organization_id', $request->user()->organization_id)->exists(), 422);
        $id = DB::table('kri_definitions')->insertGetId([...$data, 'direction' => $data['direction'] ?? 'higher_is_worse', 'is_active' => true, 'created_at' => now(), 'updated_at' => now()]);

        return response()->json(DB::table('kri_definitions')->find($id), 201);
    }

    public function updateKri(Request $request, int $kri): JsonResponse
    {
        $data = $request->validate(['risk_type_id' => ['required', 'exists:risk_types,id'], 'code' => ['required', 'string', 'max:100'], 'name' => ['required', 'string', 'max:255'], 'description' => ['nullable', 'string'], 'unit' => ['nullable', 'string', 'max:50'], 'direction' => ['nullable', 'string', 'max:50']]);
        $owned = DB::table('kri_definitions')->join('risk_types', 'risk_types.id', '=', 'kri_definitions.risk_type_id')->where('kri_definitions.id', $kri)->where('risk_types.organization_id', $request->user()->organization_id)->exists();
        abort_unless($owned && DB::table('risk_types')->where('id', $data['risk_type_id'])->where('organization_id', $request->user()->organization_id)->exists(), 404);
        DB::table('kri_definitions')->where('id', $kri)->update([...$data, 'updated_at' => now()]);

        return response()->json(DB::table('kri_definitions')->find($kri));
    }

    public function deactivateKri(Request $request, int $kri): JsonResponse
    {
        $updated = DB::table('kri_definitions')->join('risk_types', 'risk_types.id', '=', 'kri_definitions.risk_type_id')->where('kri_definitions.id', $kri)->where('risk_types.organization_id', $request->user()->organization_id)->update(['kri_definitions.is_active' => false, 'kri_definitions.updated_at' => now()]);
        abort_unless($updated, 404);

        return response()->json(['message' => 'KRI deactivated']);
    }

    public function storeRule(Request $request): JsonResponse
    {
        $data = $request->validate(['kri_definition_id' => ['required', 'exists:kri_definitions,id'], 'formula_type' => ['required', 'string', 'max:50'], 'formula_parameters' => ['nullable', 'array'], 'effective_from' => ['required', 'date'], 'effective_to' => ['nullable', 'date', 'after_or_equal:effective_from']]);
        abort_unless(DB::table('kri_definitions')->join('risk_types', 'risk_types.id', '=', 'kri_definitions.risk_type_id')->where('kri_definitions.id', $data['kri_definition_id'])->where('risk_types.organization_id', $request->user()->organization_id)->exists(), 422);
        $id = DB::table('rule_versions')->insertGetId([...$data, 'formula_parameters' => isset($data['formula_parameters']) ? json_encode($data['formula_parameters']) : null, 'status' => 'draft', 'created_by' => $request->user()->id, 'created_at' => now(), 'updated_at' => now()]);

        return response()->json(DB::table('rule_versions')->find($id), 201);
    }

    public function activateRule(int $rule, Request $request): JsonResponse
    {
        $owned = DB::table('rule_versions')->join('kri_definitions', 'kri_definitions.id', '=', 'rule_versions.kri_definition_id')->join('risk_types', 'risk_types.id', '=', 'kri_definitions.risk_type_id')->where('rule_versions.id', $rule)->where('risk_types.organization_id', $request->user()->organization_id)->exists();
        abort_unless($owned, 404);
        DB::table('rule_versions')->where('id', $rule)->update(['status' => 'active', 'updated_at' => now()]);

        return response()->json(['message' => 'Rule activated']);
    }

    public function storeThreshold(Request $request, int $rule): JsonResponse
    {
        $data = $request->validate(['score' => ['required', 'integer', 'between:1,5'], 'min_value' => ['nullable', 'numeric'], 'max_value' => ['nullable', 'numeric', 'gte:min_value'], 'label' => ['nullable', 'string', 'max:100']]);
        abort_unless(DB::table('rule_versions')->join('kri_definitions', 'kri_definitions.id', '=', 'rule_versions.kri_definition_id')->join('risk_types', 'risk_types.id', '=', 'kri_definitions.risk_type_id')->where('rule_versions.id', $rule)->where('risk_types.organization_id', $request->user()->organization_id)->exists(), 404);
        $id = DB::table('threshold_bands')->insertGetId([...$data, 'rule_version_id' => $rule, 'created_at' => now(), 'updated_at' => now()]);

        return response()->json(DB::table('threshold_bands')->find($id), 201);
    }

    public function storeWeight(Request $request): JsonResponse
    {
        $data = $request->validate(['regulatory_version_id' => ['required', 'exists:regulatory_versions,id'], 'risk_type_id' => ['nullable', 'exists:risk_types,id'], 'factor_code' => ['nullable', 'string', 'max:100'], 'weight' => ['required', 'numeric', 'min:0', 'max:1']]);
        abort_unless(DB::table('regulatory_versions')->where('id', $data['regulatory_version_id'])->where('organization_id', $request->user()->organization_id)->exists(), 404);
        if (! empty($data['risk_type_id'])) {
            abort_unless(DB::table('risk_types')->where('id', $data['risk_type_id'])->where('organization_id', $request->user()->organization_id)->exists(), 404);
        }
        $id = DB::table('weight_configs')->insertGetId([...$data, 'created_at' => now(), 'updated_at' => now()]);

        return response()->json(DB::table('weight_configs')->find($id), 201);
    }

    public function storeWorkflowStep(Request $request): JsonResponse
    {
        $data = $request->validate(['regulatory_version_id' => ['required', 'exists:regulatory_versions,id'], 'step_order' => ['required', 'integer', 'min:1'], 'name' => ['required', 'string', 'max:255'], 'required_role' => ['required', 'string', 'max:100'], 'is_required' => ['nullable', 'boolean']]);
        abort_unless(DB::table('regulatory_versions')->where('id', $data['regulatory_version_id'])->where('organization_id', $request->user()->organization_id)->exists(), 404);
        $id = DB::table('workflow_steps')->insertGetId([...$data, 'is_required' => $data['is_required'] ?? true, 'created_at' => now(), 'updated_at' => now()]);

        return response()->json(DB::table('workflow_steps')->find($id), 201);
    }
}
