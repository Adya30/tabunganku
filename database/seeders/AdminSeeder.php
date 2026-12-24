<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->firstOrNew([
            'email' => env('ADMIN_EMAIL', 'admin@tabunganku.id'),
        ]);

        $admin->forceFill([
            'name' => env('ADMIN_NAME', 'Admin'),
            'password' => Hash::make(env('ADMIN_PASSWORD', 'Admin12345!')),
            'email_verified_at' => now(),
            'is_admin' => true,
        ])->save();
    }
}
