<?php

namespace App\Services;

use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class AssessmentCalculationService
{
    public function calculate(int $assessmentId): array
    {
        $assessment = DB::table('assessments')->where('id', $assessmentId)->firstOrFail();
        $period = DB::table('assessment_periods')->where('id', $assessment->assessment_period_id)->firstOrFail();
        $rules = DB::table('kri_definitions')
            ->join('risk_types', 'risk_types.id', '=', 'kri_definitions.risk_type_id')
            ->where('risk_types.organization_id', $assessment->organization_id)
            ->where('kri_definitions.is_active', true)
            ->select('kri_definitions.*')
            ->get()
            ->mapWithKeys(fn ($kri) => [$kri->id => $this->activeRule($kri, $period->ends_at)]);

        $kriResults = [];
        $riskTypeByKri = [];
        foreach ($rules as $kriId => $rule) {
            if (! $rule) {
                continue;
            }
            $kri = DB::table('kri_definitions')->where('id', $kriId)->first();
            $riskTypeByKri[$kri->id] = $kri->risk_type_id;
            $parameters = json_decode($rule->formula_parameters ?? '{}', true) ?: [];
            $rawValue = $this->formulaValue($assessment->organization_id, $period->ends_at, $rule->formula_type, $parameters, $kri->code);
            $score = $rawValue === null ? null : $this->score($rule->id, $rawValue);
            $kriResults[] = [
                'assessment_id' => $assessmentId,
                'kri_definition_id' => $kri->id,
                'rule_version_id' => $rule->id,
                'raw_value' => $rawValue,
                'score' => $score,
                'band' => $score === null ? null : 'score_'.$score,
                'calculation_detail' => json_encode(['formula_type' => $rule->formula_type, 'parameters' => $parameters]),
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        $riskScores = collect($kriResults)
            ->filter(fn ($result) => $result['score'] !== null)
            ->groupBy(fn ($result) => $riskTypeByKri[$result['kri_definition_id']])
            ->map(fn (Collection $items) => $items->avg('score'));
        $kpmr = DB::table('kpmr_inputs')->where('assessment_period_id', $period->id)->pluck('value', 'component_code');
        $riskTypes = DB::table('risk_types')->where('organization_id', $assessment->organization_id)->where('is_active', true)->get();
        $weights = DB::table('weight_configs')->where('regulatory_version_id', $period->regulatory_version_id)->whereNotNull('risk_type_id')->pluck('weight', 'risk_type_id');
        $riskResults = $riskTypes->map(function ($risk) use ($riskScores, $kpmr, $weights, $assessmentId): ?array {
            $values = collect();
            if ($riskScores->has($risk->id)) {
                $values->push($riskScores->get($risk->id));
            }
            if ($kpmr->has($risk->code)) {
                $values->push((float) $kpmr->get($risk->code));
            }
            if ($values->isEmpty()) {
                return null;
            }

            return ['assessment_id' => $assessmentId, 'risk_type_id' => $risk->id, 'score' => $values->avg(), 'weight' => (float) ($weights[$risk->id] ?? 0), 'calculation_detail' => json_encode(['sources' => $values->count()]), 'created_at' => now(), 'updated_at' => now()];
        })->filter()->values()->all();

        $factorWeights = DB::table('weight_configs')->where('regulatory_version_id', $period->regulatory_version_id)->whereNotNull('factor_code')->pluck('weight', 'factor_code');
        $factorInputs = DB::table('factor_inputs')->where('assessment_period_id', $period->id)->get();
        $factorResults = $factorInputs->map(fn ($factor): array => ['assessment_id' => $assessmentId, 'factor_code' => $factor->factor_code, 'score' => $factor->value, 'weight' => (float) ($factorWeights[$factor->factor_code] ?? 0), 'calculation_detail' => $factor->payload, 'created_at' => now(), 'updated_at' => now()])->all();
        $riskScore = $this->weightedAverage(collect($riskResults));
        $factorScore = $this->weightedAverage(collect($factorResults));
        $score = collect([$riskScore, $factorScore])->filter(fn ($value) => $value !== null)->avg();
        $snapshot = ['calculated_at' => now()->toIso8601String(), 'kri_count' => count($kriResults), 'risk_count' => count($riskResults), 'factor_count' => count($factorResults), 'risk_score' => $riskScore, 'factor_score' => $factorScore];

        DB::transaction(function () use ($assessmentId, $kriResults, $riskResults, $factorResults, $score, $snapshot): void {
            DB::table('kri_results')->where('assessment_id', $assessmentId)->delete();
            DB::table('risk_results')->where('assessment_id', $assessmentId)->delete();
            DB::table('factor_results')->where('assessment_id', $assessmentId)->delete();
            if ($kriResults) {
                DB::table('kri_results')->insert($kriResults);
            }
            if ($riskResults) {
                DB::table('risk_results')->insert($riskResults);
            }
            if ($factorResults) {
                DB::table('factor_results')->insert($factorResults);
            }
            DB::table('tkmi_results')->updateOrInsert(['assessment_id' => $assessmentId], ['score' => $score, 'rating' => $this->rating($score), 'calculation_detail' => json_encode($snapshot), 'created_at' => now(), 'updated_at' => now()]);
            DB::table('assessments')->where('id', $assessmentId)->update(['status' => 'calculated', 'calculated_at' => now(), 'calculation_snapshot' => json_encode($snapshot), 'updated_at' => now()]);
        });

        return ['assessment_id' => $assessmentId, 'status' => 'calculated', 'score' => $score, 'rating' => $this->rating($score), 'risk_results' => $riskResults, 'factor_results' => $factorResults, 'missing_inputs' => collect($kriResults)->whereNull('score')->count()];
    }

    private function activeRule(object $kri, string $endDate): ?object
    {
        return DB::table('rule_versions')->where('kri_definition_id', $kri->id)->where('status', 'active')->whereDate('effective_from', '<=', $endDate)->where(fn ($query) => $query->whereNull('effective_to')->orWhereDate('effective_to', '>=', $endDate))->latest('effective_from')->first();
    }

    private function formulaValue(int $organizationId, string $endDate, string $type, array $parameters, string $defaultMetric): ?float
    {
        return match (strtoupper($type)) {
            'RAW' => $this->latestMetric($organizationId, $parameters['metric_code'] ?? $defaultMetric, $endDate),
            'RATIO' => ($denominator = $this->latestMetric($organizationId, $parameters['denominator_metric'] ?? '', $endDate)) && $denominator != 0 ? ($this->latestMetric($organizationId, $parameters['numerator_metric'] ?? '', $endDate) ?? 0) / $denominator * (float) ($parameters['multiplier'] ?? 1) : null,
            'STDDEV_RETURNS' => $this->standardDeviation($this->returns($this->metricSeries($organizationId, $parameters['metric_code'] ?? $defaultMetric, $endDate, (int) ($parameters['lookback_days'] ?? 365))), $parameters),
            'BETA' => $this->beta($this->returns($this->metricSeries($organizationId, $parameters['fund_metric'] ?? '', $endDate, (int) ($parameters['lookback_days'] ?? 365))), $this->returns($this->metricSeries($organizationId, $parameters['benchmark_metric'] ?? '', $endDate, (int) ($parameters['lookback_days'] ?? 365)))),
            default => throw new RuntimeException('Formula type tidak didukung: '.$type),
        };
    }

    private function latestMetric(int $organizationId, string $code, string $endDate): ?float
    {
        if ($code === '') {
            return null;
        }

        return ($metric = DB::table('raw_mi_metrics')->where('organization_id', $organizationId)->where('metric_code', $code)->whereDate('observed_on', '<=', $endDate)->latest('observed_on')->first()) ? (float) $metric->value : null;
    }

    private function metricSeries(int $organizationId, string $code, string $endDate, int $days): Collection
    {
        return DB::table('raw_mi_metrics')->where('organization_id', $organizationId)->where('metric_code', $code)->whereDate('observed_on', '>', date('Y-m-d', strtotime($endDate.' - '.$days.' days')))->whereDate('observed_on', '<=', $endDate)->orderBy('observed_on')->pluck('value');
    }

    private function returns(Collection $values): Collection
    {
        $values = $values->values();

        return $values->skip(1)->map(fn ($value, $index) => (float) $values->get($index) == 0 ? 0 : ((float) $value / (float) $values->get($index)) - 1)->values();
    }

    private function standardDeviation(Collection $values, array $parameters): ?float
    {
        if ($values->count() < 2) {
            return null;
        }
        $mean = $values->avg();
        $variance = $values->map(fn ($value) => ($value - $mean) ** 2)->avg();
        $result = sqrt($variance) * (! empty($parameters['annualize']) ? sqrt(252) : 1);

        return ! empty($parameters['as_percent']) ? $result * 100 : $result;
    }

    private function beta(Collection $fund, Collection $benchmark): ?float
    {
        $count = min($fund->count(), $benchmark->count());
        if ($count < 2) {
            return null;
        }
        $fund = $fund->take($count);
        $benchmark = $benchmark->take($count);
        $fundMean = $fund->avg();
        $benchmarkMean = $benchmark->avg();
        $covariance = $fund->zip($benchmark)->avg(fn ($pair) => ($pair[0] - $fundMean) * ($pair[1] - $benchmarkMean));
        $variance = $benchmark->map(fn ($value) => ($value - $benchmarkMean) ** 2)->avg();

        return $variance == 0 ? null : $covariance / $variance;
    }

    private function score(int $ruleId, float $value): ?int
    {
        return DB::table('threshold_bands')->where('rule_version_id', $ruleId)->where(fn ($query) => $query->whereNull('min_value')->orWhere('min_value', '<=', $value))->where(fn ($query) => $query->whereNull('max_value')->orWhere('max_value', '>=', $value))->orderBy('score')->value('score');
    }

    private function weightedAverage(Collection $items): ?float
    {
        if ($items->isEmpty()) {
            return null;
        }
        $totalWeight = $items->sum('weight');

        return $totalWeight > 0 ? $items->sum(fn ($item) => (float) $item['score'] * (float) $item['weight']) / $totalWeight : $items->avg('score');
    }

    private function rating(?float $score): ?string
    {
        return $score === null ? null : match (true) {
            $score <= 1 => 'low', $score <= 3 => 'moderate', default => 'high'
        };
    }
}
