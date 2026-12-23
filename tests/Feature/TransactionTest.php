<?php

use App\Models\User;

test('users can manage transactions and see daily and monthly summaries', function () {
    $user = User::factory()->create();
    $today = now()->toDateString();

    $this->actingAs($user);

    $this->post(route('transactions.store'), [
        'name' => 'Gaji',
        'amount' => 5000000,
        'date' => $today,
        'type' => 'income',
    ])->assertSessionHas('status');

    $this->post(route('transactions.store'), [
        'name' => 'Makan siang',
        'amount' => 50000,
        'date' => $today,
        'type' => 'expense',
        'expense_type' => 'harian',
        'is_routine' => false,
    ])->assertSessionHas('status');

    $this->post(route('transactions.store'), [
        'name' => 'Internet',
        'amount' => 300000,
        'date' => $today,
        'type' => 'expense',
        'expense_type' => 'bulanan',
        'is_routine' => true,
    ])->assertSessionHas('status');

    $expense = $user->transactions()->where('name', 'Makan siang')->firstOrFail();

    $this->put(route('transactions.update', $expense), [
        'name' => 'Makan malam',
        'amount' => 75000,
        'date' => $today,
        'type' => 'expense',
        'expense_type' => 'harian',
        'is_routine' => false,
    ])->assertSessionHas('status');

    $this->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('dashboard')
            ->where('summary.today.income', 5000000)
            ->where('summary.today.expense', 375000)
            ->where('summary.month.income', 5000000)
            ->where('summary.month.expense', 375000)
            ->where('summary.total.income', 5000000)
            ->where('summary.total.expense', 375000)
            ->has('recentTransactions', 3));

    $this->get(route('transactions.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('transactions/index')
            ->has('transactions', 3));

    $this->get(route('transactions.daily'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('transactions/daily')
            ->has('transactions', 3));

    $this->get(route('transactions.monthly'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('transactions/monthly')
            ->has('transactions', 3));

    $this->get(route('transactions.routine'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('transactions/routine')
            ->has('transactions', 1)
            ->where('totalRoutine', 300000));

    $this->get(route('profile'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('profile'));

    $this->post(route('transactions.store'), [
        'name' => 'Pengeluaran invalid',
        'amount' => 1000,
        'date' => $today,
        'type' => 'expense',
    ])->assertSessionHasErrors('expense_type');

    $internet = $user->transactions()->where('name', 'Internet')->firstOrFail();

    $this->delete(route('transactions.destroy', $internet))->assertSessionHas('status');
    expect($user->transactions()->count())->toBe(2);
});

test('users cannot change another user transaction', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $transaction = $owner->transactions()->create([
        'name' => 'Milik owner',
        'amount' => 10000,
        'date' => now()->toDateString(),
        'type' => 'expense',
        'expense_type' => 'harian',
        'is_routine' => false,
    ]);

    $this->actingAs($other)
        ->delete(route('transactions.destroy', $transaction))
        ->assertForbidden();
});

test('transactions can be searched, filtered and sorted', function () {
    $user = User::factory()->create();

    $this->actingAs($user);

    $rows = [
        ['name' => 'Makan siang', 'amount' => 50000, 'date' => '2026-01-05', 'type' => 'expense', 'expense_type' => 'harian', 'is_routine' => false],
        ['name' => 'Makan malam', 'amount' => 90000, 'date' => '2026-02-10', 'type' => 'expense', 'expense_type' => 'harian', 'is_routine' => false],
        ['name' => 'Gaji', 'amount' => 5000000, 'date' => '2026-02-01', 'type' => 'income', 'expense_type' => null, 'is_routine' => false],
    ];

    foreach ($rows as $row) {
        $user->transactions()->create($row);
    }

    $this->get(route('transactions.index', ['q' => 'makan']))
        ->assertInertia(fn ($page) => $page
            ->has('transactions', 2)
            ->where('filters.q', 'makan'));

    $this->get(route('transactions.index', ['type' => 'income']))
        ->assertInertia(fn ($page) => $page
            ->has('transactions', 1)
            ->where('transactions.0.name', 'Gaji'));

    $this->get(route('transactions.index', ['from' => '2026-02-01', 'to' => '2026-02-28']))
        ->assertInertia(fn ($page) => $page
            ->has('transactions', 2)
            ->where('transactions.0.name', 'Makan malam'));

    $this->get(route('transactions.index', ['sort' => 'nominal_terbesar']))
        ->assertInertia(fn ($page) => $page
            ->where('transactions.0.name', 'Gaji')
            ->where('transactions.2.name', 'Makan siang'));

    $this->get(route('transactions.index', ['sort' => 'nominal_terkecil']))
        ->assertInertia(fn ($page) => $page
            ->where('transactions.0.name', 'Makan siang'));

    $this->get(route('transactions.index', ['type' => 'aneh', 'sort' => 'acak']))
        ->assertInertia(fn ($page) => $page
            ->has('transactions', 3)
            ->where('filters.type', null)
            ->where('filters.sort', 'terbaru'));

    $this->get(route('transactions.index', ['q' => '%']))
        ->assertInertia(fn ($page) => $page->has('transactions', 0));
});

test('a transaction moved to yesterday leaves the today summary', function () {
    $user = User::factory()->create();
    $today = now()->toDateString();
    $yesterday = now()->subDay()->toDateString();

    $this->actingAs($user);

    $this->post(route('transactions.store'), [
        'name' => 'Belanja',
        'amount' => 90000,
        'date' => $today,
        'type' => 'expense',
        'expense_type' => 'harian',
        'is_routine' => false,
    ])->assertSessionHas('status');

    $transaction = $user->transactions()->where('name', 'Belanja')->firstOrFail();

    $this->put(route('transactions.update', $transaction), [
        'name' => 'Belanja',
        'amount' => 90000,
        'date' => $yesterday,
        'type' => 'expense',
        'expense_type' => 'harian',
        'is_routine' => false,
    ])->assertSessionHas('status');

    expect($transaction->refresh()->date->toDateString())->toBe($yesterday);

    $this->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('summary.todayDate', $today)
            ->where('summary.today.expense', 0)
            ->where('summary.total.expense', 90000));
});
