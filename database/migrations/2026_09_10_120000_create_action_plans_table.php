<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('action_plans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('assessment_id')->constrained()->cascadeOnDelete();
            $table->foreignId('risk_type_id')->nullable()->constrained()->nullOnDelete();
            $table->string('title');
            $table->decimal('score', 8, 4)->nullable();
            $table->string('status')->default('open');
            $table->date('due_at')->nullable();
            $table->timestamp('resolved_at')->nullable();
            $table->timestamps();

            $table->unique(['assessment_id', 'risk_type_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('action_plans');
    }
};
