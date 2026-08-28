<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('assessments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('assessment_period_id')->constrained()->restrictOnDelete();
            $table->foreignId('created_by')->constrained('users')->restrictOnDelete();
            $table->string('status')->default('draft')->index();
            $table->timestamp('calculated_at')->nullable();
            $table->timestamp('submitted_at')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->timestamp('locked_at')->nullable();
            $table->json('calculation_snapshot')->nullable();
            $table->timestamps();
            $table->unique(['organization_id', 'assessment_period_id']);
        });
        Schema::create('kri_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_id')->constrained()->cascadeOnDelete();
            $table->foreignId('kri_definition_id')->constrained()->restrictOnDelete();
            $table->foreignId('rule_version_id')->constrained()->restrictOnDelete();
            $table->decimal('raw_value', 30, 12)->nullable();
            $table->decimal('score', 10, 4)->nullable();
            $table->string('band')->nullable();
            $table->json('calculation_detail')->nullable();
            $table->timestamps();
            $table->unique(['assessment_id', 'kri_definition_id']);
        });
        Schema::create('risk_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_id')->constrained()->cascadeOnDelete();
            $table->foreignId('risk_type_id')->constrained()->restrictOnDelete();
            $table->decimal('score', 10, 4)->nullable();
            $table->decimal('weight', 10, 6)->nullable();
            $table->json('calculation_detail')->nullable();
            $table->timestamps();
            $table->unique(['assessment_id', 'risk_type_id']);
        });
        Schema::create('factor_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_id')->constrained()->cascadeOnDelete();
            $table->string('factor_code');
            $table->decimal('score', 10, 4)->nullable();
            $table->decimal('weight', 10, 6)->nullable();
            $table->json('calculation_detail')->nullable();
            $table->timestamps();
            $table->unique(['assessment_id', 'factor_code']);
        });
        Schema::create('tkmi_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_id')->unique()->constrained()->cascadeOnDelete();
            $table->decimal('score', 10, 4)->nullable();
            $table->string('rating')->nullable();
            $table->string('action_plan_trigger')->nullable();
            $table->json('calculation_detail')->nullable();
            $table->timestamps();
        });
        Schema::create('approvals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_id')->constrained()->cascadeOnDelete();
            $table->foreignId('workflow_step_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('approver_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('status')->default('pending')->index();
            $table->text('notes')->nullable();
            $table->timestamp('acted_at')->nullable();
            $table->timestamps();
            $table->index(['assessment_id', 'status']);
        });
        Schema::create('stress_runs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_id')->constrained()->cascadeOnDelete();
            $table->foreignId('created_by')->constrained('users')->restrictOnDelete();
            $table->string('status')->default('completed')->index();
            $table->json('input')->nullable();
            $table->json('result')->nullable();
            $table->timestamps();
        });
        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organization_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('action')->index();
            $table->string('auditable_type')->nullable();
            $table->unsignedBigInteger('auditable_id')->nullable();
            $table->json('old_values')->nullable();
            $table->json('new_values')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->timestamps();
            $table->index(['auditable_type', 'auditable_id']);
        });
    }

    public function down(): void
    {
        foreach (['audit_logs', 'stress_runs', 'approvals', 'tkmi_results', 'factor_results', 'risk_results', 'kri_results', 'assessments'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
