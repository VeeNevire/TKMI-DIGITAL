<?php

use App\Http\Controllers\Api\AdminConfigurationController;
use App\Http\Controllers\Api\AssessmentController;
use App\Http\Controllers\Api\InputDataController;
use App\Http\Controllers\Api\StressTestController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'landing')->name('home');

Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'show'])->name('login');

    Route::post('/login', [LoginController::class, 'store']);
});

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/dashboard/configuration', [AdminConfigurationController::class, 'page'])->name('configuration.page');
    Route::get('/dashboard/regulatory', [AdminConfigurationController::class, 'regulatoryPage'])->name('regulatory.page');
    Route::get('/dashboard/calculation-configuration', [AdminConfigurationController::class, 'calculationPage'])->name('calculation.configuration.page');
    Route::get('/dashboard/import', [InputDataController::class, 'importPage'])->name('import.page');
    Route::get('/dashboard/import/template', [InputDataController::class, 'downloadTemplate'])->name('import.template');
    Route::get('/dashboard/assessment', [AssessmentController::class, 'page'])->name('assessment.page');
    Route::get('/dashboard/stress-ai', [AssessmentController::class, 'stressPage'])->name('stress.ai.page');

    Route::post('/logout', [LoginController::class, 'destroy'])->name('logout');

    Route::prefix('api/admin')->middleware('tkmi.permission:configuration.manage')->group(function () {
        Route::get('/configuration', [AdminConfigurationController::class, 'index']);
        Route::post('/regulatory-versions', [AdminConfigurationController::class, 'storeRegulatoryVersion']);
        Route::post('/periods', [AdminConfigurationController::class, 'storePeriod']);
        Route::post('/risks', [AdminConfigurationController::class, 'storeRisk'])->name('admin.risks.store');
        Route::patch('/risks/{risk}', [AdminConfigurationController::class, 'updateRisk'])->name('admin.risks.update');
        Route::post('/risks/{risk}/deactivate', [AdminConfigurationController::class, 'deactivateRisk'])->name('admin.risks.deactivate');
        Route::post('/kri', [AdminConfigurationController::class, 'storeKri']);
        Route::patch('/kri/{kri}', [AdminConfigurationController::class, 'updateKri'])->name('admin.kri.update');
        Route::post('/kri/{kri}/deactivate', [AdminConfigurationController::class, 'deactivateKri'])->name('admin.kri.deactivate');
        Route::post('/rules', [AdminConfigurationController::class, 'storeRule']);
        Route::post('/rules/{rule}/activate', [AdminConfigurationController::class, 'activateRule']);
        Route::post('/rules/{rule}/thresholds', [AdminConfigurationController::class, 'storeThreshold']);
        Route::post('/weights', [AdminConfigurationController::class, 'storeWeight']);
        Route::post('/workflow', [AdminConfigurationController::class, 'storeWorkflowStep']);
    });

    Route::prefix('api/input')->middleware('tkmi.permission:assessment.manage')->group(function () {
        Route::post('/funds', [InputDataController::class, 'storeFund']);
        Route::post('/mi-metrics', [InputDataController::class, 'storeMiMetric']);
        Route::post('/kpmr', [InputDataController::class, 'storeKpmr']);
        Route::post('/factors', [InputDataController::class, 'storeFactor']);
        Route::post('/excel', [InputDataController::class, 'importExcel'])->name('input.excel');
    });

    Route::prefix('api/assessments')->middleware('tkmi.permission:assessment.manage')->group(function () {
        Route::get('/', [AssessmentController::class, 'index']);
        Route::post('/', [AssessmentController::class, 'store']);
        Route::post('/{assessment}/calculate', [AssessmentController::class, 'calculate']);
        Route::post('/{assessment}/submit', [AssessmentController::class, 'submit']);
        Route::post('/{assessment}/approve', [AssessmentController::class, 'approve']);
        Route::post('/{assessment}/reject', [AssessmentController::class, 'reject']);
        Route::get('/{assessment}/results', [AssessmentController::class, 'results'])->name('assessments.results');
    });

    Route::prefix('api/stress-tests')->middleware('tkmi.permission:assessment.manage')->group(function () {
        Route::get('/{assessment}', [StressTestController::class, 'index'])->name('stress-tests.index');
        Route::post('/{assessment}', [StressTestController::class, 'run'])->name('stress-tests.run');
    });

    Route::post('/api/ai/{assessment}/analyze', [StressTestController::class, 'analyze'])
        ->middleware('tkmi.permission:assessment.manage')
        ->name('ai.analyze');
});
