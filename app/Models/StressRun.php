<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StressRun extends Model
{
    protected $fillable = ['assessment_id', 'created_by', 'status', 'input', 'result'];

    protected function casts(): array
    {
        return ['input' => 'array', 'result' => 'array'];
    }
}
