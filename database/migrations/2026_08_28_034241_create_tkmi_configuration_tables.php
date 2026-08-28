<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('organizations', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('code')->unique();
            $table->string('status')->default('active')->index();
            $table->json('settings')->nullable();
            $table->timestamps();
        });
        Schema::create('roles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('slug');
            $table->json('permissions')->nullable();
            $table->timestamps();
            $table->unique(['organization_id', 'slug']);
        });
        Schema::create('regulatory_versions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('version');
            $table->date('effective_from');
            $table->date('effective_to')->nullable();
            $table->string('status')->default('draft')->index();
            $table->json('settings_json')->nullable();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->index(['organization_id', 'effective_from', 'effective_to'], 'rv_org_effective_idx');
        });
        Schema::create('assessment_periods', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('regulatory_version_id')->constrained()->restrictOnDelete();
            $table->string('name');
            $table->date('starts_at');
            $table->date('ends_at');
            $table->string('status')->default('open')->index();
            $table->timestamps();
            $table->unique(['organization_id', 'starts_at', 'ends_at']);
        });
        Schema::create('risk_types', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->string('code');
            $table->string('name');
            $table->string('category')->index();
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
            $table->unique(['organization_id', 'code']);
        });
        Schema::create('kri_definitions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('risk_type_id')->constrained()->cascadeOnDelete();
            $table->string('code');
            $table->string('name');
            $table->text('description')->nullable();
            $table->string('unit')->nullable();
            $table->string('direction')->default('higher_is_worse');
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
            $table->unique(['risk_type_id', 'code']);
        });
        Schema::create('rule_versions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('kri_definition_id')->constrained()->cascadeOnDelete();
            $table->string('formula_type');
            $table->json('formula_parameters')->nullable();
            $table->date('effective_from');
            $table->date('effective_to')->nullable();
            $table->string('status')->default('draft')->index();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->index(['kri_definition_id', 'effective_from']);
        });
        Schema::create('threshold_bands', function (Blueprint $table) {
            $table->id();
            $table->foreignId('rule_version_id')->constrained()->cascadeOnDelete();
            $table->unsignedTinyInteger('score');
            $table->decimal('min_value', 20, 8)->nullable();
            $table->decimal('max_value', 20, 8)->nullable();
            $table->string('label')->nullable();
            $table->timestamps();
            $table->unique(['rule_version_id', 'score']);
        });
        Schema::create('weight_configs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('regulatory_version_id')->constrained()->cascadeOnDelete();
            $table->foreignId('risk_type_id')->nullable()->constrained()->cascadeOnDelete();
            $table->string('factor_code')->nullable();
            $table->decimal('weight', 10, 6);
            $table->timestamps();
            $table->index(['regulatory_version_id', 'factor_code']);
        });
        Schema::create('workflow_steps', function (Blueprint $table) {
            $table->id();
            $table->foreignId('regulatory_version_id')->constrained()->cascadeOnDelete();
            $table->unsignedSmallInteger('step_order');
            $table->string('name');
            $table->string('required_role');
            $table->boolean('is_required')->default(true);
            $table->timestamps();
            $table->unique(['regulatory_version_id', 'step_order']);
        });
        Schema::create('organization_user', function (Blueprint $table) {
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->timestamps();
            $table->primary(['organization_id', 'user_id']);
        });
        Schema::create('role_user', function (Blueprint $table) {
            $table->foreignId('role_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->timestamps();
            $table->primary(['role_id', 'user_id']);
        });
    }

    public function down(): void
    {
        foreach (['role_user', 'organization_user', 'workflow_steps', 'weight_configs', 'threshold_bands', 'rule_versions', 'kri_definitions', 'risk_types', 'assessment_periods', 'regulatory_versions', 'roles', 'organizations'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
