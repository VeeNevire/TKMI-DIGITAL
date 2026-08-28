<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['organization_id', 'name', 'version', 'effective_from', 'effective_to', 'status', 'settings_json', 'created_by'])]
class RegulatoryVersion extends Model
{
    protected function casts(): array
    {
        return ['effective_from' => 'date', 'effective_to' => 'date', 'settings_json' => 'array'];
    }

    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function assessmentPeriods(): HasMany
    {
        return $this->hasMany(AssessmentPeriod::class);
    }

    public function ruleVersions(): HasMany
    {
        return $this->hasManyThrough(RuleVersion::class, KriDefinition::class);
    }

    public function workflowSteps(): HasMany
    {
        return $this->hasMany(WorkflowStep::class);
    }
}
