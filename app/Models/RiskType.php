<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['organization_id', 'code', 'name', 'category', 'sort_order', 'is_active'])]
class RiskType extends Model
{
    protected function casts(): array
    {
        return ['is_active' => 'boolean'];
    }

    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class);
    }

    public function kriDefinitions(): HasMany
    {
        return $this->hasMany(KriDefinition::class);
    }

    public function riskResults(): HasMany
    {
        return $this->hasMany(RiskResult::class);
    }
}
