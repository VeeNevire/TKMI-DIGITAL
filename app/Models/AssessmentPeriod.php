<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['organization_id', 'regulatory_version_id', 'name', 'starts_at', 'ends_at', 'status'])]
class AssessmentPeriod extends Model
{
    protected function casts(): array
    {
        return ['starts_at' => 'date', 'ends_at' => 'date'];
    }

    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class);
    }

    public function regulatoryVersion(): BelongsTo
    {
        return $this->belongsTo(RegulatoryVersion::class);
    }

    public function assessments(): HasMany
    {
        return $this->hasMany(Assessment::class);
    }

    public function dataImports(): HasMany
    {
        return $this->hasMany(DataImport::class);
    }
}
