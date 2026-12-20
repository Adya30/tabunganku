<?php

namespace App\Http\Middleware;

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
                'user' => $request->user(),
            ],
            'flash' => [
                'status' => fn (): ?string => $request->session()->get('status'),
            ],
            'notifications' => function () use ($request) {
                $user = $request->user();

                if (! $user) {
                    return [];
                }

                $calendarNotifications = $user->calendarNotes()
                    ->whereBetween('date', [now()->toDateString(), now()->addDays(4)->toDateString()])
                    ->orderBy('date')
                    ->get(['id', 'title', 'date', 'created_at'])
                    ->map(fn ($note) => [
                        'id' => 'calendar-'.$note->id,
                        'kind' => 'calendar',
                        'name' => $note->title,
                        'amount' => null,
                        'date' => $note->date->toDateString(),
                        'days_left' => (int) now()->startOfDay()->diffInDays($note->date->copy()->startOfDay()),
                        'created_at' => $note->created_at,
                    ]);

                $transactionNotifications = $user->transactions()
                    ->orderByDesc('created_at')
                    ->limit(8)
                    ->get(['id', 'name', 'amount', 'date', 'type', 'created_at'])
                    ->map(fn ($transaction) => [
                        'id' => $transaction->id,
                        'kind' => $transaction->type,
                        'name' => $transaction->name,
                        'amount' => $transaction->amount,
                        'date' => $transaction->date->toDateString(),
                        'days_left' => null,
                        'created_at' => $transaction->created_at,
                    ]);

                return $calendarNotifications
                    ->concat($transactionNotifications)
                    ->values()
                    ->all();
            },
        ];
    }
}
