<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Show the executive dashboard.
     */
    public function index(Request $request): Response
    {
        $assessment = DB::table('assessments')
            ->leftJoin('tkmi_results', 'tkmi_results.assessment_id', '=', 'assessments.id')
            ->leftJoin('assessment_periods', 'assessment_periods.id', '=', 'assessments.assessment_period_id')
            ->where('assessments.organization_id', $request->user()->organization_id)
            ->latest('assessments.created_at')
            ->select('assessments.id', 'assessments.status', 'assessment_periods.name as period_name', 'tkmi_results.score', 'tkmi_results.rating')
            ->first();

        $risks = $assessment
            ? DB::table('risk_results')->join('risk_types', 'risk_types.id', '=', 'risk_results.risk_type_id')->where('assessment_id', $assessment->id)->orderByDesc('risk_results.score')->select('risk_types.code', 'risk_types.name', 'risk_results.score')->get()
            : collect();

        return Inertia::render('dashboard', ['dashboard' => ['assessment' => $assessment, 'risks' => $risks]]);
    }
}
