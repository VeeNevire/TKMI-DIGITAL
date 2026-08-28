<?php

namespace Database\Seeders;

use App\Models\Organization;
use App\Models\RiskType;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $organization = Organization::updateOrCreate(
            ['code' => 'TKMI-DEMO'],
            ['name' => 'TKMI Digital', 'status' => 'active']
        );

        $adminRole = Role::updateOrCreate(
            ['organization_id' => $organization->id, 'slug' => 'super-admin'],
            ['name' => 'Super Admin', 'permissions' => ['*']]
        );

        $admin = User::updateOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'TKMI Super Admin',
                'password' => Hash::make('12345678'),
                'organization_id' => $organization->id,
                'status' => 'active',
            ]
        );

        $organization->users()->syncWithoutDetaching([$admin->id]);
        $admin->roles()->syncWithoutDetaching([$adminRole->id]);

        $risks = [
            ['code' => 'MARKET', 'name' => 'Risiko Pasar', 'category' => 'product'],
            ['code' => 'LIQUIDITY', 'name' => 'Risiko Likuiditas', 'category' => 'product'],
            ['code' => 'CREDIT', 'name' => 'Risiko Kredit', 'category' => 'product'],
            ['code' => 'CONCENTRATION', 'name' => 'Risiko Konsentrasi', 'category' => 'product'],
            ['code' => 'OPERATIONAL', 'name' => 'Risiko Operasional', 'category' => 'manajemen_investasi'],
            ['code' => 'LEGAL', 'name' => 'Risiko Hukum', 'category' => 'manajemen_investasi'],
            ['code' => 'COMPLIANCE', 'name' => 'Risiko Kepatuhan', 'category' => 'manajemen_investasi'],
            ['code' => 'REPUTATION', 'name' => 'Risiko Reputasi', 'category' => 'manajemen_investasi'],
            ['code' => 'STRATEGIC', 'name' => 'Risiko Strategis', 'category' => 'manajemen_investasi'],
            ['code' => 'INVESTMENT', 'name' => 'Risiko Investasi', 'category' => 'manajemen_investasi'],
        ];

        foreach ($risks as $sortOrder => $risk) {
            RiskType::updateOrCreate(
                ['organization_id' => $organization->id, 'code' => $risk['code']],
                [...$risk, 'sort_order' => $sortOrder + 1, 'is_active' => true]
            );
        }

        $this->command?->info('Organization: '.$organization->code);
        $this->command?->info('Admin: '.$admin->email);
        $this->command?->info('Role: '.$adminRole->slug);
        $this->command?->info('Risk types seeded: '.RiskType::where('organization_id', $organization->id)->count());
    }
}
