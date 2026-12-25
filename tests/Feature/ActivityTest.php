<?php

use App\Models\User;
use App\Models\UserFeature;

test('users can create, update and delete activities with time range', function () {
    $user = User::factory()->create();
    $today = now()->toDateString();

    $this->actingAs($user);

    $this->post(route('activities.store'), [
        'name' => 'Olahraga pagi',
        'type' => 'rutin',
        'date' => $today,
        'start_time' => '06:00',
        'end_time' => '07:00',
    ])->assertSessionHas('status');

    $activity = $user->activities()->where('name', 'Olahraga pagi')->firstOrFail();

    expect($activity->type)->toBe('rutin');

    $this->put(route('activities.update', $activity), [
        'name' => 'Olahraga malam',
        'type' => 'harian',
        'date' => $today,
        'start_time' => '19:00',
        'end_time' => '20:30',
    ])->assertSessionHas('status');

    $activity->refresh();

    expect($activity->name)->toBe('Olahraga malam')
        ->and($activity->type)->toBe('harian')
        ->and($activity->googleCalendarUrl())->toContain('action=TEMPLATE')
        ->and($activity->googleCalendarUrl())->toContain('text=Olahraga');

    $this->get(route('activities.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('activities/index')
            ->has('activities', 1)
            ->where('activities.0.start_time', '19:00'));

    $this->get(route('calendar.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('calendar')
            ->has('activities', 1));

    $this->delete(route('activities.destroy', $activity))->assertSessionHas('status');
    expect($user->activities()->count())->toBe(0);
});

test('activity validation rejects bad time range and type', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('activities.store'), [
            'name' => 'Kegiatan salah',
            'type' => 'mingguan',
            'date' => now()->toDateString(),
            'start_time' => '10:00',
            'end_time' => '09:00',
        ])
        ->assertSessionHasErrors(['type', 'end_time']);

    expect($user->activities()->count())->toBe(0);
});

test('users cannot change activities of another user', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $activity = $owner->activities()->create([
        'name' => 'Rapat',
        'type' => 'harian',
        'date' => now()->toDateString(),
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]);

    $this->actingAs($other)
        ->put(route('activities.update', $activity), [
            'name' => 'Dicuri',
            'type' => 'harian',
            'date' => now()->toDateString(),
            'start_time' => '09:00',
            'end_time' => '10:00',
        ])
        ->assertForbidden();

    $this->actingAs($other)
        ->delete(route('activities.destroy', $activity))
        ->assertForbidden();

    expect($activity->fresh()->name)->toBe('Rapat');
});

test('activities appear in calendar notifications and rbac feature list', function () {
    $user = User::factory()->create();
    UserFeature::create(['user_id' => $user->id, 'feature' => 'activities']);

    $user->activities()->create([
        'name' => 'Meeting',
        'type' => 'harian',
        'date' => now()->toDateString(),
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]);

    $this->actingAs($user)
        ->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('auth.user.features', fn ($features) => collect($features)->contains('activities'))
            ->where('notifications', fn ($notifications) => collect($notifications)
                ->contains(fn ($item) => $item['kind'] === 'activity' && $item['name'] === 'Meeting' && $item['time'] === '09:00 - 10:00')));

    $admin = User::factory()->create(['is_admin' => true]);

    $this->actingAs($admin)
        ->get(route('admin.rbac.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('features', fn ($features) => collect($features)
                ->contains(fn ($feature) => $feature['slug'] === 'activities' && $feature['label'] === 'Kegiatan')));
});

test('ai can create, update and delete activities', function () {
    $user = User::factory()->create();
    $today = now()->toDateString();

    $this->actingAs($user)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                [
                    'kind' => 'activity',
                    'name' => 'Olahraga pagi',
                    'type' => 'rutin',
                    'date' => $today,
                    'start_time' => '06:00',
                    'end_time' => '07:00',
                ],
            ],
        ])
        ->assertOk()
        ->assertJsonPath('saved.0', fn (string $label): bool => str_starts_with($label, 'Kegiatan Olahraga pagi (Rutin)'));

    $activity = $user->activities()->where('name', 'Olahraga pagi')->firstOrFail();

    $this->actingAs($user)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                [
                    'kind' => 'update_activity',
                    'id' => $activity->id,
                    'name' => 'Olahraga malam',
                    'type' => 'harian',
                    'date' => $today,
                    'start_time' => '19:00',
                    'end_time' => '20:00',
                ],
            ],
        ])
        ->assertOk()
        ->assertJsonPath('saved.0', fn (string $label): bool => str_starts_with($label, 'Ubah kegiatan Olahraga malam (Harian)'));

    expect($activity->fresh()->start_time)->toBe('19:00');

    $this->actingAs($user)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                ['kind' => 'delete_activity', 'id' => $activity->id],
            ],
        ])
        ->assertOk()
        ->assertJsonPath('saved.0', fn (string $label): bool => str_starts_with($label, 'Hapus kegiatan Olahraga malam'));

    expect($user->activities()->count())->toBe(0);
});

test('ai cannot change an activity of another user', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $activity = $owner->activities()->create([
        'name' => 'Rapat',
        'type' => 'harian',
        'date' => now()->toDateString(),
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]);

    $this->actingAs($other)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [['kind' => 'delete_activity', 'id' => $activity->id]],
        ])
        ->assertStatus(422);

    expect($owner->activities()->count())->toBe(1);
});
