<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('system_settings')->insert([
            ['key' => 'tutorial_rate_per_hour', 'value' => '150.00', 'description' => 'Standard tutorial rate per student per hour (PHP)'],
            ['key' => 'default_tutor_rate_per_hour', 'value' => '60.00', 'description' => 'Default tutor compensation per teaching hour (PHP)'],
            ['key' => 'monthly_rent', 'value' => '3000.00', 'description' => 'Monthly center rent (PHP)'],
            ['key' => 'operating_days_per_month', 'value' => '26', 'description' => 'Typical operating days per month'],
        ]);

        DB::table('subjects')->insert([
            ['name' => 'Mathematics', 'description' => 'K-6 Mathematics & Singapore Math'],
            ['name' => 'English', 'description' => 'Reading, Grammar & Writing'],
            ['name' => 'Science', 'description' => 'Elementary Science'],
            ['name' => 'Filipino', 'description' => 'Filipino Language & Comprehension'],
        ]);

        $adminId = DB::table('users')->insertGetId([
            'name' => 'Lass & Lad Admin',
            'email' => 'admin@lassandlad.local',
            'password' => Hash::make('ChangeMe123!'),
            'role' => 'admin',
            'is_active' => true,
        ]);

        DB::table('audit_logs')->insert([
            'user_id' => $adminId,
            'action' => 'system.seeded',
            'entity_type' => 'system',
            'details' => json_encode(['message' => 'Initial database seeded']),
        ]);
    }
}
