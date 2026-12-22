<?php

use App\Events\FinanceDataChanged;
use App\Models\User;
use Illuminate\Support\Facades\Event;

test('a new transaction broadcasts to the owner channel', function () {
    $user = User::factory()->create();

    Event::fake([FinanceDataChanged::class]);

    $user->transactions()->create([
        'name' => 'Kopi',
        'amount' => 1000,
        'date' => now()->toDateString(),
        'type' => 'expense',
        'expense_type' => 'harian',
        'is_routine' => false,
    ]);

    Event::assertDispatched(
        FinanceDataChanged::class,
        fn (FinanceDataChanged $event): bool => $event->userId === (string) $user->id
            && $event->kind === 'transaction.created'
            && $event->broadcastOn()[0]->name === 'private-App.Models.User.'.$user->id,
    );
});

test('a deleted transaction broadcasts to the owner channel', function () {
    $user = User::factory()->create();
    $transaction = $user->transactions()->create([
        'name' => 'Kopi',
        'amount' => 1000,
        'date' => now()->toDateString(),
        'type' => 'expense',
        'expense_type' => 'harian',
        'is_routine' => false,
    ]);

    Event::fake([FinanceDataChanged::class]);

    $transaction->delete();

    Event::assertDispatched(
        FinanceDataChanged::class,
        fn (FinanceDataChanged $event): bool => $event->kind === 'transaction.deleted',
    );
});
