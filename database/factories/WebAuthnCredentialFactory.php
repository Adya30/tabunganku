<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class WebAuthnCredentialFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'name' => fake()->word(),
            'credential_id' => Str::random(32),
            'public_key' => "-----BEGIN PUBLIC KEY-----\n".Str::random(64)."\n-----END PUBLIC KEY-----",
            'sign_count' => 0,
            'transports' => ['internal'],
        ];
    }
}
