<?php

namespace Database\Seeders;

use App\Models\AssessmentPeriod;
use App\Models\Organization;
use App\Models\RegulatoryVersion;
use App\Models\RiskType;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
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

        $regulatoryVersion = RegulatoryVersion::updateOrCreate(
            ['organization_id' => $organization->id, 'version' => 'TKMI-2026-Q3'],
            [
                'name' => 'TKMI Composite Score — Standar OJK',
                'effective_from' => '2026-01-01',
                'status' => 'active',
                'created_by' => $admin->id,
                // Watch limit 1.5 / max threshold 2.0, as specified for the TKMI composite rating.
                'settings_json' => [
                    'rating_tiers' => [
                        [1.5, 'Peringkat 1 (Sehat)'],
                        [2.0, 'Peringkat 2 (Pengawasan)'],
                        [null, 'Peringkat 3 (Perlu Tindakan)'],
                    ],
                ],
            ]
        );

        AssessmentPeriod::updateOrCreate(
            ['organization_id' => $organization->id, 'regulatory_version_id' => $regulatoryVersion->id, 'name' => 'Q3 2026'],
            ['starts_at' => '2026-07-01', 'ends_at' => '2026-09-30', 'status' => 'open']
        );

        // The four TKMI factors and their default weights (40/30/20/10%).
        $factorWeights = [
            'CAPITAL_EARNINGS' => 0.40,
            'ASSET_QUALITY_LIQUIDITY' => 0.30,
            'MANAGEMENT_OPERATIONS' => 0.20,
            'MARKET_MACRO' => 0.10,
        ];
        foreach ($factorWeights as $factorCode => $weight) {
            DB::table('weight_configs')->updateOrInsert(
                ['regulatory_version_id' => $regulatoryVersion->id, 'factor_code' => $factorCode],
                ['risk_type_id' => null, 'weight' => $weight, 'created_at' => now(), 'updated_at' => now()]
            );
        }

        $this->command?->info('Organization: '.$organization->code);
        $this->command?->info('Regulatory version: '.$regulatoryVersion->version.' (bobot 40/30/20/10%, watch limit 1.5, max 2.0)');
        $this->command?->info('Admin: '.$admin->email);
        $this->command?->info('Role: '.$adminRole->slug);
        $this->command?->info('Risk types seeded: '.RiskType::where('organization_id', $organization->id)->count());
    }
}
