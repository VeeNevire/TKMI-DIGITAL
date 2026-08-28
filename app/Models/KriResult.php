<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class KriResult extends Model
{
    protected $guarded = [];

    public function kriDefinition(): BelongsTo
    {
        return $this->belongsTo(KriDefinition::class);
    }
}
