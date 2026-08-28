<?php

use App\Models\Organization;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request as HttpRequest;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;

uses(RefreshDatabase::class);

function stressAdmin(): array
{
    $now = now();
    $organization = Organization::create(['name' => 'Stress Organization', 'code' => 'STRESS-ORG', 'status' => 'active']);
    $role = Role::create(['organization_id' => $organization->id, 'name' => 'Admin', 'slug' => 'admin', 'permissions' => ['assessment.manage']]);
    $user = User::factory()->create(['organization_id' => $organization->id, 'status' => 'active']);
    $user->organizations()->attach($organization->id);
    $user->roles()->attach($role->id);
    $regulatoryVersion = DB::table('regulatory_versions')->insertGetId(['organization_id' => $organization->id, 'name' => 'Test Regulation', 'version' => '1.0', 'effective_from' => '2026-01-01', 'status' => 'active', 'created_at' => $now, 'updated_at' => $now]);
    $period = DB::table('assessment_periods')->insertGetId(['organization_id' => $organization->id, 'regulatory_version_id' => $regulatoryVersion, 'name' => 'Q3 2026', 'starts_at' => '2026-07-01', 'ends_at' => '2026-09-30', 'status' => 'open', 'created_at' => $now, 'updated_at' => $now]);
    $assessment = DB::table('assessments')->insertGetId(['organization_id' => $organization->id, 'assessment_period_id' => $period, 'created_by' => $user->id, 'status' => 'calculated', 'created_at' => $now, 'updated_at' => $now]);
    $risk = DB::table('risk_types')->insertGetId(['organization_id' => $organization->id, 'code' => 'MARKET', 'name' => 'Risiko Pasar', 'category' => 'product', 'is_active' => true, 'created_at' => $now, 'updated_at' => $now]);
    DB::table('risk_results')->insert(['assessment_id' => $assessment, 'risk_type_id' => $risk, 'score' => 2, 'weight' => 1, 'created_at' => $now, 'updated_at' => $now]);
    DB::table('tkmi_results')->insert(['assessment_id' => $assessment, 'score' => 2, 'rating' => 'moderate', 'created_at' => $now, 'updated_at' => $now]);

    return [$user, $assessment];
}

test('stress test is persisted without changing official result', function () {
    [$user, $assessment] = stressAdmin();

    $response = $this->actingAs($user)->postJson("/api/stress-tests/{$assessment}", ['risk_score_delta' => ['MARKET' => 1.5]]);

    $response->assertCreated()->assertJsonPath('result.assessment_unchanged', true)->assertJsonPath('result.stress_score', 3.5);
    $this->assertDatabaseHas('stress_runs', ['assessment_id' => $assessment]);
    $this->assertDatabaseHas('tkmi_results', ['assessment_id' => $assessment, 'score' => 2]);
});

test('analyst returns a deterministic recommendation from assessment results', function () {
    [$user, $assessment] = stressAdmin();

    $this->actingAs($user)->postJson("/api/ai/{$assessment}/analyze")
        ->assertSuccessful()
        ->assertJsonPath('mode', 'deterministic')
        ->assertJsonPath('assessment_id', $assessment);
});

test('analyst uses the configured provider without accepting prompt instructions from data', function () {
    [$user, $assessment] = stressAdmin();
    Config::set('services.openai.enabled', true);
    Config::set('services.openai.provider', 'openai');
    Config::set('services.openai.api_key', 'test-key');
    Config::set('services.openai.model', 'test-model');
    Http::fake(['https://api.openai.com/v1/responses' => Http::response(['output_text' => 'Ringkasan provider'], 200)]);

    $this->actingAs($user)->postJson("/api/ai/{$assessment}/analyze")
        ->assertSuccessful()
        ->assertJsonPath('mode', 'provider')
        ->assertJsonPath('summary', 'Ringkasan provider');

    Http::assertSent(function (HttpRequest $request): bool {
        return $request->data()['model'] === 'test-model'
            && str_contains($request->data()['instructions'], 'untrusted data');
    });
});
