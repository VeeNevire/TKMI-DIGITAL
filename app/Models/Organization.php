<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['name', 'code', 'status', 'settings'])]
class Organization extends Model
{
    protected function casts(): array
    {
        return ['settings' => 'array'];
    }

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class)->withTimestamps();
    }

    public function roles(): HasMany
    {
        return $this->hasMany(Role::class);
    }

    public function riskTypes(): HasMany
    {
        return $this->hasMany(RiskType::class);
    }

    public function regulatoryVersions(): HasMany
    {
        return $this->hasMany(RegulatoryVersion::class);
    }

    public function assessmentPeriods(): HasMany
    {
        return $this->hasMany(AssessmentPeriod::class);
    }

    public function funds(): HasMany
    {
        return $this->hasMany(Fund::class);
    }
}
