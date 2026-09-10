<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display label per factor_code, in the order the TKMI Composite Score weights them.
     * These codes are just a convention (seeded via php artisan db:seed) — Configuration
     * can still register other factor_code weights, which fall back to the code itself.
     */
    private const FACTOR_LABELS = [
        'CAPITAL_EARNINGS' => 'Capital & Earnings',
        'ASSET_QUALITY_LIQUIDITY' => 'Asset Quality & Liquidity',
        'MANAGEMENT_OPERATIONS' => 'Management & Operations',
        'MARKET_MACRO' => 'Market & Macro',
    ];

    /**
     * Show the executive dashboard.
     */
    public function index(Request $request): Response
    {
        $organizationId = $request->user()->organization_id;

        $assessment = DB::table('assessments')
            ->leftJoin('tkmi_results', 'tkmi_results.assessment_id', '=', 'assessments.id')
            ->leftJoin('assessment_periods', 'assessment_periods.id', '=', 'assessments.assessment_period_id')
            ->where('assessments.organization_id', $organizationId)
            ->latest('assessments.created_at')
            ->select('assessments.id', 'assessments.status', 'assessment_periods.id as period_id', 'assessment_periods.regulatory_version_id', 'assessment_periods.name as period_name', 'tkmi_results.score', 'tkmi_results.rating', 'tkmi_results.calculation_detail')
            ->first();
        $snapshot = $assessment?->calculation_detail ? (json_decode($assessment->calculation_detail, true) ?: []) : [];
        // KPMR (Kualitas Penerapan Manajemen Risiko) inputs feed straight into risk_results, so the
        // KPI card reads the plain average of what was imported for this period as a quick summary.
        $kpmrScore = $assessment
            ? DB::table('kpmr_inputs')->where('assessment_period_id', $assessment->period_id)->avg('value')
            : null;

        $risks = $assessment
            ? DB::table('risk_results')->join('risk_types', 'risk_types.id', '=', 'risk_results.risk_type_id')->where('assessment_id', $assessment->id)->orderByDesc('risk_results.score')->select('risk_types.code', 'risk_types.name', 'risk_results.score')->get()
            : collect();

        $trend = DB::table('tkmi_results')
            ->join('assessments', 'assessments.id', '=', 'tkmi_results.assessment_id')
            ->join('assessment_periods', 'assessment_periods.id', '=', 'assessments.assessment_period_id')
            ->where('assessments.organization_id', $organizationId)
            ->select('assessment_periods.id as period_id', 'assessment_periods.ends_at', 'assessment_periods.name as label', 'tkmi_results.score', 'tkmi_results.updated_at')
            ->get()
            ->sortByDesc('updated_at')
            ->unique('period_id') // keep only the latest calculation per period
            ->sortBy('ends_at')
            ->values();

        $tiers = $this->ratingTiers($assessment?->regulatory_version_id);
        // "Previous" is the period right before this assessment's period in the trend line,
        // not just the second-to-last row — those differ if an older period got recalculated last.
        $currentIndex = $assessment ? $trend->search(fn ($point) => $point->period_id === $assessment->period_id) : false;
        $composite = [
            'value' => $assessment?->score !== null ? (float) $assessment->score : null,
            'previous' => $currentIndex !== false && $currentIndex > 0 ? (float) $trend[$currentIndex - 1]->score : null,
            'rating' => $assessment?->rating,
            'watch_limit' => $tiers[0][0] ?? 1.5,
            'threshold' => $tiers[1][0] ?? 2.0,
        ];

        $factors = $assessment
            ? DB::table('factor_results')->where('assessment_id', $assessment->id)->get()->map(fn ($factor) => [
                'key' => $factor->factor_code,
                'label' => self::FACTOR_LABELS[$factor->factor_code] ?? $factor->factor_code,
                'score' => (float) $factor->score,
                'weight' => round(((float) $factor->weight) * 100),
            ])
            : collect();

        $actionPlans = DB::table('action_plans')
            ->where('organization_id', $organizationId)
            ->orderByRaw("status = 'open' desc") // open items first
            ->orderBy('due_at')
            ->limit(10)
            ->get()
            ->map(fn ($plan) => [
                'key' => (string) $plan->id,
                'title' => $plan->title,
                'due' => Carbon::parse($plan->due_at)->translatedFormat('d M Y'),
                'status' => $plan->status === 'completed' ? 'Completed' : (Carbon::parse($plan->due_at)->isPast() ? 'Overdue' : 'On Track'),
            ]);

        return Inertia::render('dashboard', ['dashboard' => [
            'assessment' => $assessment,
            'risks' => $risks,
            'trend' => $trend->map(fn ($point) => ['label' => $point->label, 'score' => (float) $point->score])->all(),
            'composite' => $composite,
            'factors' => $factors,
            'alerts' => $actionPlans,
            'inherent_risk' => $snapshot['risk_score'] ?? null,
            'kpmr_score' => $kpmrScore !== null ? (float) $kpmrScore : null,
        ]]);
    }

    /**
     * The two rating tier boundaries (watch limit, max threshold), from the regulatory
     * version's settings_json.rating_tiers when configured, else the TKMI spec defaults.
     */
    private function ratingTiers(?int $regulatoryVersionId): array
    {
        $default = [[1.5, 'Peringkat 1 (Sehat)'], [2.0, 'Peringkat 2 (Pengawasan)'], [null, 'Peringkat 3 (Perlu Tindakan)']];
        if (! $regulatoryVersionId) {
            return $default;
        }
        $settingsJson = DB::table('regulatory_versions')->where('id', $regulatoryVersionId)->value('settings_json');
        $settings = $settingsJson ? (json_decode($settingsJson, true) ?: []) : [];

        return $settings['rating_tiers'] ?? $default;
    }
}
