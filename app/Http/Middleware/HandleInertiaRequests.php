<?php

namespace App\Http\Middleware;

use App\Http\Controllers\Admin\RbacController;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user() ? array_merge(
                    $request->user()->toArray(),
                    [
                        'features' => $request->user()->is_admin
                            ? array_keys(RbacController::FEATURES)
                            : $request->user()->features()->pluck('feature')->all(),
                    ],
                ) : null,
            ],
            'flash' => [
                'status' => fn (): ?string => $request->session()->get('status'),
            ],
            'push' => [
                'publicKey' => fn (): ?string => config('webpush.vapid.public_key'),
            ],
            'turnstile' => [
                'siteKey' => fn (): ?string => config('services.turnstile.site_key'),
            ],
            'notifications' => function () use ($request) {
                $user = $request->user();

                if (! $user) {
                    return [];
                }

                $reminderStart = now()->startOfDay()->toDateString();
                $reminderEnd = now()->addDays(3)->startOfDay()->toDateString();

                $calendarNotifications = $user->calendarNotes()
                    ->whereBetween('date', [$reminderStart, $reminderEnd])
                    ->orderBy('date')
                    ->get(['id', 'title', 'date', 'created_at'])
                    ->map(fn ($note) => [
                        'id' => 'calendar-'.$note->id,
                        'kind' => 'calendar',
                        'name' => $note->title,
                        'amount' => null,
                        'date' => $note->date->toDateString(),
                        'days_left' => (int) now()->startOfDay()->diffInDays($note->date->copy()->startOfDay()),
                        'is_routine' => false,
                        'created_at' => $note->created_at,
                    ]);

                $activityNotifications = $user->activities()
                    ->whereBetween('date', [$reminderStart, $reminderEnd])
                    ->orderBy('date')
                    ->orderBy('start_time')
                    ->get(['id', 'name', 'type', 'date', 'start_time', 'end_time', 'created_at'])
                    ->map(fn ($activity) => [
                        'id' => 'activity-'.$activity->id,
                        'kind' => 'activity',
                        'name' => $activity->name,
                        'amount' => null,
                        'date' => $activity->date->toDateString(),
                        'days_left' => (int) now()->startOfDay()->diffInDays($activity->date->copy()->startOfDay()),
                        'is_routine' => $activity->type === 'rutin',
                        'time' => substr((string) $activity->start_time, 0, 5).' - '.substr((string) $activity->end_time, 0, 5),
                        'created_at' => $activity->created_at,
                    ]);

                $transactionNotifications = $user->transactions()
                    ->whereDate('date', '>=', now()->subDays(2)->toDateString())
                    ->orderByDesc('created_at')
                    ->limit(8)
                    ->get(['id', 'name', 'amount', 'date', 'type', 'is_routine', 'created_at'])
                    ->map(fn ($transaction) => [
                        'id' => $transaction->id,
                        'kind' => $transaction->type,
                        'name' => $transaction->name,
                        'amount' => $transaction->amount,
                        'date' => $transaction->date->toDateString(),
                        'days_left' => null,
                        'is_routine' => (bool) $transaction->is_routine,
                        'created_at' => $transaction->created_at,
                    ]);

                return $calendarNotifications
                    ->concat($activityNotifications)
                    ->concat($transactionNotifications)
                    ->values()
                    ->all();
            },
        ];
    }
}
