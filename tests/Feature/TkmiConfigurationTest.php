<?php

use App\Models\Organization;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function configurationAdmin(): User
{
    $organization = Organization::create(['name' => 'Test Organization', 'code' => 'TEST-ORG', 'status' => 'active']);
    $role = Role::create(['organization_id' => $organization->id, 'name' => 'Admin', 'slug' => 'admin', 'permissions' => ['configuration.manage']]);
    $user = User::factory()->create(['organization_id' => $organization->id, 'status' => 'active']);
    $user->organizations()->attach($organization->id);
    $user->roles()->attach($role->id);

    return $user;
}

test('admin can create a risk type and kri from the configuration api', function () {
    $user = configurationAdmin();

    $risk = $this->actingAs($user)->postJson('/api/admin/risks', [
        'code' => 'MARKET', 'name' => 'Risiko Pasar', 'category' => 'product',
    ])->assertCreated()->json('id');

    $this->actingAs($user)->postJson('/api/admin/kri', [
        'risk_type_id' => $risk, 'code' => 'NAV_VOLATILITY', 'name' => 'NAV Volatility', 'unit' => 'percent',
    ])->assertCreated()->assertJsonPath('risk_type_id', $risk);
});

test('configuration api denies users without the required permission', function () {
    $organization = Organization::create(['name' => 'Viewer Organization', 'code' => 'VIEW-ORG', 'status' => 'active']);
    $user = User::factory()->create(['organization_id' => $organization->id, 'status' => 'active']);

    $this->actingAs($user)->getJson('/api/admin/configuration')->assertForbidden();
});

test('admin can deactivate a risk type without deleting it', function () {
    $user = configurationAdmin();
    $riskId = $this->actingAs($user)->postJson('/api/admin/risks', ['code' => 'LEGAL', 'name' => 'Risiko Hukum', 'category' => 'manajemen_investasi'])->json('id');

    $this->actingAs($user)->postJson("/api/admin/risks/{$riskId}/deactivate")->assertSuccessful();
    $this->assertDatabaseHas('risk_types', ['id' => $riskId, 'is_active' => false]);
});
