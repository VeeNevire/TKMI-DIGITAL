<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('data_sources', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('source_type');
            $table->string('reference')->nullable();
            $table->string('status')->default('active')->index();
            $table->timestamps();
        });
        Schema::create('funds', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->string('code');
            $table->string('name');
            $table->string('fund_type')->nullable();
            $table->decimal('aum', 24, 8)->nullable();
            $table->string('status')->default('active')->index();
            $table->timestamps();
            $table->unique(['organization_id', 'code']);
        });
        Schema::create('data_imports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('assessment_period_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('data_source_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('uploaded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('filename');
            $table->string('file_hash', 64)->nullable();
            $table->string('status')->default('processing')->index();
            $table->unsignedInteger('row_count')->default(0);
            $table->json('errors')->nullable();
            $table->timestamps();
        });
        Schema::create('raw_fund_metrics', function (Blueprint $table) {
            $table->id();
            $table->foreignId('fund_id')->constrained()->cascadeOnDelete();
            $table->foreignId('data_source_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('data_import_id')->nullable()->constrained()->nullOnDelete();
            $table->string('metric_code');
            $table->date('observed_on');
            $table->decimal('value', 30, 12);
            $table->json('metadata')->nullable();
            $table->timestamps();
            $table->unique(['fund_id', 'metric_code', 'observed_on']);
            $table->index(['metric_code', 'observed_on']);
        });
        Schema::create('raw_mi_metrics', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organization_id')->constrained()->cascadeOnDelete();
            $table->foreignId('data_source_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('data_import_id')->nullable()->constrained()->nullOnDelete();
            $table->string('metric_code');
            $table->date('observed_on');
            $table->decimal('value', 30, 12);
            $table->json('metadata')->nullable();
            $table->timestamps();
            $table->unique(['organization_id', 'metric_code', 'observed_on']);
            $table->index(['metric_code', 'observed_on']);
        });
        Schema::create('kpmr_inputs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_period_id')->constrained()->cascadeOnDelete();
            $table->string('component_code');
            $table->decimal('value', 30, 12)->nullable();
            $table->json('payload')->nullable();
            $table->foreignId('data_import_id')->nullable()->constrained()->nullOnDelete();
            $table->timestamps();
            $table->unique(['assessment_period_id', 'component_code']);
        });
        Schema::create('factor_inputs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('assessment_period_id')->constrained()->cascadeOnDelete();
            $table->string('factor_code');
            $table->decimal('value', 30, 12)->nullable();
            $table->json('payload')->nullable();
            $table->foreignId('data_import_id')->nullable()->constrained()->nullOnDelete();
            $table->timestamps();
            $table->unique(['assessment_period_id', 'factor_code']);
        });
    }

    public function down(): void
    {
        foreach (['factor_inputs', 'kpmr_inputs', 'raw_mi_metrics', 'raw_fund_metrics', 'data_imports', 'funds', 'data_sources'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
