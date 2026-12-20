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
