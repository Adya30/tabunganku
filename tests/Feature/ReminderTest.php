<?php

use App\Models\Activity;
use App\Models\CalendarNote;
use App\Models\User;
use App\Services\PushNotifier;
use Illuminate\Support\Facades\Cache;

test('creating due activity or calendar note sends reminder immediately', function () {
    $user = User::factory()->create();
    $titles = [];

    $this->mock(PushNotifier::class)
        ->shouldReceive('send')
        ->twice()
        ->andReturnUsing(function ($sentUser, string $title) use (&$titles): void {
            $titles[] = $title;
        });

    $user->activities()->create([
        'name' => 'Olahraga pagi',
        'type' => 'rutin',
        'date' => now()->toDateString(),
        'start_time' => '06:00',
        'end_time' => '07:00',
    ]);

    $user->calendarNotes()->create([
        'title' => 'Bayar listrik',
        'date' => now()->addDays(2)->toDateString(),
    ]);

    expect($titles)->toContain('Kegiatan hari ini (Hari H)')
        ->and($titles)->toContain('Catatan kalender H-2');
});

test('creating activity or note more than three days ahead does not send reminder yet', function () {
    $user = User::factory()->create();

    $this->mock(PushNotifier::class)->shouldNotReceive('send');

    $user->activities()->create([
        'name' => 'Rapat jauh',
        'type' => 'harian',
        'date' => now()->addDays(5)->toDateString(),
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]);

    $user->calendarNotes()->create([
        'title' => 'Catatan jauh',
        'date' => now()->addDays(4)->toDateString(),
    ]);
});

test('reminder command sends H-3 to H-day reminders once per day', function () {
    Cache::flush();

    $user = User::factory()->create();
    $titles = [];

    Activity::withoutEvents(fn () => $user->activities()->create([
        'name' => 'Kegiatan H-3',
        'type' => 'harian',
        'date' => now()->addDays(3)->toDateString(),
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]));

    Activity::withoutEvents(fn () => $user->activities()->create([
        'name' => 'Kegiatan H-4',
        'type' => 'harian',
        'date' => now()->addDays(4)->toDateString(),
        'start_time' => '09:00',
        'end_time' => '10:00',
    ]));

    CalendarNote::withoutEvents(fn () => $user->calendarNotes()->create([
        'title' => 'Catatan H-1',
        'date' => now()->addDays(1)->toDateString(),
    ]));

    $this->mock(PushNotifier::class)
        ->shouldReceive('send')
        ->twice()
        ->andReturnUsing(function ($sentUser, string $title) use (&$titles): void {
            $titles[] = $title;
        });

    $this->artisan('reminders:send')->assertSuccessful();
    $this->artisan('reminders:send')->assertSuccessful();

    expect($titles)->toContain('Kegiatan H-3')
        ->and($titles)->toContain('Catatan kalender H-1')
        ->and($titles)->toHaveCount(2);
});
