<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['organization_id', 'assessment_id', 'risk_type_id', 'title', 'score', 'status', 'due_at', 'resolved_at'])]
class ActionPlan extends Model
{
    protected function casts(): array
    {
        return ['score' => 'float', 'due_at' => 'date', 'resolved_at' => 'datetime'];
    }

    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class);
    }

    public function assessment(): BelongsTo
    {
        return $this->belongsTo(Assessment::class);
    }

    public function riskType(): BelongsTo
    {
        return $this->belongsTo(RiskType::class);
    }
}
