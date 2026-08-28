<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['risk_type_id', 'code', 'name', 'description', 'unit', 'direction', 'is_active'])]
class KriDefinition extends Model
{
    protected function casts(): array
    {
        return ['is_active' => 'boolean'];
    }

    public function riskType(): BelongsTo
    {
        return $this->belongsTo(RiskType::class);
    }

    public function ruleVersions(): HasMany
    {
        return $this->hasMany(RuleVersion::class);
    }

    public function results(): HasMany
    {
        return $this->hasMany(KriResult::class);
    }
}
