<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

#[Fillable(['organization_id', 'assessment_period_id', 'created_by', 'status', 'calculated_at', 'submitted_at', 'approved_at', 'locked_at', 'calculation_snapshot'])]
class Assessment extends Model
{
    protected function casts(): array
    {
        return ['calculated_at' => 'datetime', 'submitted_at' => 'datetime', 'approved_at' => 'datetime', 'locked_at' => 'datetime', 'calculation_snapshot' => 'array'];
    }

    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class);
    }

    public function period(): BelongsTo
    {
        return $this->belongsTo(AssessmentPeriod::class, 'assessment_period_id');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function kriResults(): HasMany
    {
        return $this->hasMany(KriResult::class);
    }

    public function riskResults(): HasMany
    {
        return $this->hasMany(RiskResult::class);
    }

    public function factorResults(): HasMany
    {
        return $this->hasMany(FactorResult::class);
    }

    public function tkmiResult(): HasOne
    {
        return $this->hasOne(TkmiResult::class);
    }

    public function approvals(): HasMany
    {
        return $this->hasMany(Approval::class);
    }

    public function stressRuns(): HasMany
    {
        return $this->hasMany(StressRun::class);
    }
}
