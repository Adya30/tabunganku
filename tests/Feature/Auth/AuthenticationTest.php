<?php

use App\Models\User;
use App\Notifications\ResetPasswordNotification;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Password;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Support\WebAuthnFixture;

test('guests are redirected to the login page from the dashboard', function () {
    $this->get(route('dashboard'))->assertRedirect(route('login'));
});

test('logged in users are sent away from the login page', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('login'))
        ->assertRedirect(route('dashboard'));
});

test('the home page sends guests to login and users to the dashboard', function () {
    $this->get(route('home'))->assertRedirect(route('login'));

    $this->actingAs(User::factory()->create())
        ->get(route('home'))
        ->assertRedirect(route('dashboard'));
});

test('the login page renders', function () {
    $this->get(route('login'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('auth/login'));
});

test('users can log in with email and password', function () {
    $user = User::factory()->create([
        'email' => 'budi@example.com',
        'password' => 'password123',
    ]);

    $this->post(route('login'), [
        'email' => 'budi@example.com',
        'password' => 'password123',
    ])->assertRedirect(route('dashboard'));

    $this->assertAuthenticatedAs($user);
});

test('users cannot log in with a wrong password', function () {
    User::factory()->create([
        'email' => 'budi@example.com',
        'password' => 'password123',
    ]);

    $this->from(route('login'))
        ->post(route('login'), [
            'email' => 'budi@example.com',
            'password' => 'wrong-password',
        ])
        ->assertRedirect(route('login'))
        ->assertSessionHasErrors('email');

    $this->assertGuest();
});

test('login attempts are rate limited', function () {
    for ($attempt = 0; $attempt < 5; $attempt++) {
        $this->from(route('login'))
            ->post(route('login'), [
                'email' => 'spam@example.com',
                'password' => 'wrong-password',
            ])
            ->assertSessionHasErrors('email');
    }

    $this->from(route('login'))
        ->post(route('login'), [
            'email' => 'spam@example.com',
            'password' => 'wrong-password',
        ])
        ->assertRedirect(route('login'))
        ->assertSessionHasErrors('email');

    expect(session('errors')->first('email'))->toContain('Terlalu banyak');
});

test('the forgot password page renders and sends a reset link', function () {
    Notification::fake();

    $user = User::factory()->create(['email' => 'siti@example.com']);

    $this->get(route('password.request'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('auth/forgot-password'));

    $this->post(route('password.email'), ['email' => 'siti@example.com'])
        ->assertSessionHas('status');

    Notification::assertSentTo($user, ResetPasswordNotification::class);
});

test('forgot password requests are rate limited', function () {
    Notification::fake();

    User::factory()->create(['email' => 'reset@example.com']);

    for ($attempt = 0; $attempt < 3; $attempt++) {
        $this->from(route('password.request'))->post(route('password.email'), [
            'email' => 'reset@example.com',
        ]);
    }

    $this->from(route('password.request'))
        ->post(route('password.email'), ['email' => 'reset@example.com'])
        ->assertRedirect(route('password.request'))
        ->assertSessionHasErrors('email');

    expect(session('errors')->first('email'))->toContain('Terlalu banyak');
});

test('users can reset their password with a valid token', function () {
    $user = User::factory()->create([
        'email' => 'andi@example.com',
        'password' => 'old-password',
    ]);

    $token = Password::createToken($user);

    $this->post(route('password.store'), [
        'token' => $token,
        'email' => 'andi@example.com',
        'password' => 'new-password-123',
        'password_confirmation' => 'new-password-123',
    ])->assertRedirect(route('login'));

    expect(Hash::check('new-password-123', $user->refresh()->password))->toBeTrue();
});

test('users can register a fingerprint and log in with it', function () {
    $user = User::factory()->create(['email' => 'dewi@example.com']);
    $fixture = new WebAuthnFixture(origin: rtrim((string) config('app.url'), '/'));

    $this->actingAs($user);

    $options = $this->postJson(route('fingerprint.options'))->assertOk()->json('publicKey');

    $this->postJson(route('fingerprint.store'), $fixture->registrationPayload($options['challenge'], $user->id))
        ->assertOk()
        ->assertJsonStructure(['message']);

    $this->assertDatabaseHas('webauthn_credentials', [
        'user_id' => $user->id,
        'credential_id' => WebAuthnFixture::base64Url($fixture->credentialId),
    ]);

    $this->post(route('logout'))->assertRedirect(route('login'));
    $this->assertGuest();

    $loginOptions = $this->postJson(route('login.fingerprint.options'), [
        'email' => $user->email,
    ])->assertOk()->json('publicKey');

    expect($loginOptions['allowCredentials'])->toHaveCount(1);

    $this->postJson(
        route('login.fingerprint'),
        $fixture->authenticationPayload($loginOptions['challenge'], $user->id),
    )
        ->assertOk()
        ->assertJson(['redirect' => route('dashboard')]);

    $this->assertAuthenticatedAs($user);
});

test('fingerprint login rejects an unknown credential', function () {
    $fixture = new WebAuthnFixture(origin: rtrim((string) config('app.url'), '/'));

    $options = $this->postJson(route('login.fingerprint.options'), [])
        ->assertOk()
        ->json('publicKey');

    $this->postJson(
        route('login.fingerprint'),
        $fixture->authenticationPayload($options['challenge'], '00000000-0000-0000-0000-000000000000'),
    )->assertStatus(422)->assertJsonValidationErrors('fingerprint');

    $this->assertGuest();
});

test('the reset password form is rate limited', function () {
    User::factory()->create(['email' => 'batas@example.com']);

    foreach (range(1, 6) as $attempt) {
        $this->post(route('password.store'), [
            'token' => 'token-palsu-'.$attempt,
            'email' => 'batas@example.com',
            'password' => 'new-password-123',
            'password_confirmation' => 'new-password-123',
        ])->assertRedirect();
    }

    $this->post(route('password.store'), [
        'token' => 'token-palsu-7',
        'email' => 'batas@example.com',
        'password' => 'new-password-123',
        'password_confirmation' => 'new-password-123',
    ])->assertSessionHasErrors('email');

    expect(session('errors')->first('email'))->toContain('Terlalu banyak');
});
