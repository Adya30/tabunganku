<?php

use App\Models\User;

test('confirmed ai actions are saved for the logged in user', function () {
    $user = User::factory()->create();
    $today = now()->toDateString();

    $this->actingAs($user)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                [
                    'kind' => 'transaction',
                    'name' => 'Makan siang',
                    'amount' => 25000,
                    'date' => $today,
                    'type' => 'expense',
                    'expense_type' => 'harian',
                    'is_routine' => false,
                ],
                [
                    'kind' => 'note',
                    'title' => 'Bayar listrik',
                    'date' => $today,
                ],
            ],
        ])
        ->assertOk()
        ->assertJsonPath('saved.0', 'Pengeluaran Makan siang Rp 25.000 tanggal '.now()->locale('id')->translatedFormat('d F Y'));

    $this->assertDatabaseHas('transactions', [
        'user_id' => $user->id,
        'name' => 'Makan siang',
        'amount' => 25000,
    ]);

    $this->assertDatabaseHas('calendar_notes', [
        'user_id' => $user->id,
        'title' => 'Bayar listrik',
    ]);
});

test('invalid ai actions are rejected before saving', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                [
                    'kind' => 'transaction',
                    'name' => 'Makan siang',
                    'amount' => 0,
                    'date' => now()->toDateString(),
                    'type' => 'expense',
                ],
            ],
        ])
        ->assertStatus(422);

    $this->assertDatabaseCount('transactions', 0);
    $this->assertDatabaseCount('calendar_notes', 0);
});

test('ai can delete a transaction and restore the last deleted one', function () {
    $user = User::factory()->create();
    $transaction = $user->transactions()->create([
        'name' => 'Kopi',
        'amount' => 18000,
        'date' => now()->toDateString(),
        'type' => 'expense',
        'expense_type' => 'harian',
        'is_routine' => false,
    ]);

    $this->actingAs($user)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                ['kind' => 'delete_transaction', 'id' => $transaction->id],
            ],
        ])
        ->assertOk()
        ->assertJsonPath('saved.0', fn (string $label): bool => str_starts_with($label, 'Hapus pengeluaran Kopi Rp 18.000'));

    $this->assertSoftDeleted('transactions', ['id' => $transaction->id]);

    $this->actingAs($user)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [['kind' => 'restore_transaction']],
        ])
        ->assertOk()
        ->assertJsonPath('message', fn (string $message): bool => str_starts_with($message, 'Tersimpan: Kembalikan pengeluaran Kopi Rp 18.000'));

    $this->assertNotSoftDeleted('transactions', ['id' => $transaction->id]);
});

test('ai can create, update and delete savings', function () {
    $user = User::factory()->create();
    $saving = $user->savings()->create([
        'name' => 'Dana darurat',
        'amount' => 100000,
    ]);

    $this->actingAs($user)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                ['kind' => 'saving', 'name' => 'Liburan', 'amount' => 50000],
            ],
        ])
        ->assertOk()
        ->assertJsonPath('saved.0', 'Tabungan Liburan Rp 50.000');

    $this->assertDatabaseHas('savings', [
        'user_id' => $user->id,
        'name' => 'Liburan',
        'amount' => 50000,
    ]);

    $this->actingAs($user)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                ['kind' => 'update_saving', 'id' => $saving->id, 'name' => 'Dana darurat keluarga', 'amount' => 150000],
            ],
        ])
        ->assertOk()
        ->assertJsonPath('saved.0', 'Ubah tabungan Dana darurat keluarga Rp 150.000');

    $this->assertDatabaseHas('savings', [
        'id' => $saving->id,
        'name' => 'Dana darurat keluarga',
        'amount' => 150000,
    ]);

    $this->actingAs($user)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                ['kind' => 'delete_saving', 'id' => $saving->id],
            ],
        ])
        ->assertOk()
        ->assertJsonPath('saved.0', 'Hapus tabungan Dana darurat keluarga Rp 150.000');

    $this->assertSoftDeleted('savings', ['id' => $saving->id]);
});

test('ai cannot update or delete a saving of another user', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $saving = $owner->savings()->create([
        'name' => 'Dana darurat',
        'amount' => 100000,
    ]);

    $this->actingAs($other)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                ['kind' => 'update_saving', 'id' => $saving->id, 'name' => 'Dicuri', 'amount' => 1],
            ],
        ])
        ->assertStatus(422);

    $this->actingAs($other)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                ['kind' => 'delete_saving', 'id' => $saving->id],
            ],
        ])
        ->assertStatus(422);

    $this->assertDatabaseHas('savings', [
        'id' => $saving->id,
        'name' => 'Dana darurat',
        'amount' => 100000,
    ]);
    $this->assertNotSoftDeleted('savings', ['id' => $saving->id]);
});

test('ai cannot delete a transaction of another user', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $transaction = $owner->transactions()->create([
        'name' => 'Kopi',
        'amount' => 18000,
        'date' => now()->toDateString(),
        'type' => 'expense',
        'expense_type' => 'harian',
        'is_routine' => false,
    ]);

    $this->actingAs($other)
        ->postJson(route('ai-chat.actions'), [
            'actions' => [
                ['kind' => 'delete_transaction', 'id' => $transaction->id],
            ],
        ])
        ->assertStatus(422);

    $this->assertNotSoftDeleted('transactions', ['id' => $transaction->id]);
});
