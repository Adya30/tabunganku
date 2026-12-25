<?php

namespace App\Services;

use App\Models\Activity;
use App\Models\Saving;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class AiActionRunner
{
    /**
     * Save the actions the user confirmed in the chat widget.
     *
     * @param  array<int, array<string, mixed>>  $actions
     * @return array<int, string> Human readable labels of the saved data.
     *
     * @throws ValidationException
     */
    public function save(User $user, array $actions): array
    {
        $validated = array_map(fn (mixed $action): array => $this->validate($action), $actions);

        return DB::transaction(fn (): array => array_map(
            fn (array $action): string => $this->create($user, $action),
            $validated,
        ));
    }

    /**
     * @return array<string, mixed>
     *
     * @throws ValidationException
     */
    private function validate(mixed $action): array
    {
        if (! is_array($action)) {
            throw ValidationException::withMessages([
                'actions' => 'Format data tidak valid.',
            ]);
        }

        $kind = $action['kind'] ?? null;

        if ($kind === 'saving') {
            return [
                ...Validator::make($action, [
                    'name' => ['required', 'string', 'max:120'],
                    'amount' => ['required', 'integer', 'min:1', 'max:999999999999'],
                ], [
                    'name.required' => 'Nama tabungan wajib diisi.',
                    'name.max' => 'Nama tabungan terlalu panjang.',
                    'amount.required' => 'Nominal tabungan wajib diisi.',
                    'amount.integer' => 'Nominal tabungan harus berupa angka.',
                    'amount.min' => 'Nominal tabungan harus lebih dari 0.',
                    'amount.max' => 'Nominal tabungan terlalu besar.',
                ])->validate(),
                'kind' => 'saving',
            ];
        }

        if ($kind === 'note') {
            return [
                ...Validator::make($action, [
                    'title' => ['required', 'string', 'max:120'],
                    'date' => [
                        'required',
                        'date',
                        'after_or_equal:'.now()->startOfYear()->toDateString(),
                        'before_or_equal:'.now()->endOfYear()->toDateString(),
                    ],
                ], [
                    'title.required' => 'Nama catatan wajib diisi.',
                    'title.max' => 'Nama catatan terlalu panjang.',
                    'date.required' => 'Tanggal catatan wajib diisi.',
                    'date.date' => 'Tanggal catatan tidak valid.',
                    'date.after_or_equal' => 'Tanggal catatan harus di tahun ini.',
                    'date.before_or_equal' => 'Tanggal catatan harus di tahun ini.',
                ])->validate(),
                'kind' => 'note',
            ];
        }

        if ($kind === 'update_saving') {
            return [
                ...Validator::make($action, [
                    'id' => ['required', 'string'],
                    'name' => ['required', 'string', 'max:120'],
                    'amount' => ['required', 'integer', 'min:1', 'max:999999999999'],
                ], [
                    'name.required' => 'Nama tabungan wajib diisi.',
                    'name.max' => 'Nama tabungan terlalu panjang.',
                    'amount.required' => 'Nominal tabungan wajib diisi.',
                    'amount.integer' => 'Nominal tabungan harus berupa angka.',
                    'amount.min' => 'Nominal tabungan harus lebih dari 0.',
                    'amount.max' => 'Nominal tabungan terlalu besar.',
                ])->validate(),
                'kind' => 'update_saving',
            ];
        }

        if ($kind === 'delete_saving') {
            return [
                'kind' => 'delete_saving',
                'id' => trim((string) ($action['id'] ?? '')),
            ];
        }

        if ($kind === 'delete_transaction') {
            return [
                'kind' => 'delete_transaction',
                'id' => trim((string) ($action['id'] ?? '')),
            ];
        }

        if ($kind === 'delete_activity') {
            return [
                'kind' => 'delete_activity',
                'id' => trim((string) ($action['id'] ?? '')),
            ];
        }

        if ($kind === 'activity' || $kind === 'update_activity') {
            $validated = Validator::make($action, [
                'name' => ['required', 'string', 'max:120'],
                'type' => ['required', Rule::in(['rutin', 'harian'])],
                'date' => [
                    'required',
                    'date',
                    'after_or_equal:'.now()->startOfYear()->toDateString(),
                    'before_or_equal:'.now()->endOfYear()->toDateString(),
                ],
                'start_time' => ['required', 'date_format:H:i'],
                'end_time' => ['required', 'date_format:H:i', 'after:start_time'],
            ], [
                'name.required' => 'Nama kegiatan wajib diisi.',
                'name.max' => 'Nama kegiatan terlalu panjang.',
                'type.required' => 'Jenis kegiatan wajib diisi.',
                'type.in' => 'Jenis kegiatan tidak valid.',
                'date.required' => 'Tanggal kegiatan wajib diisi.',
                'date.date' => 'Tanggal kegiatan tidak valid.',
                'date.after_or_equal' => 'Tanggal kegiatan harus di tahun ini.',
                'date.before_or_equal' => 'Tanggal kegiatan harus di tahun ini.',
                'start_time.required' => 'Jam mulai wajib diisi.',
                'start_time.date_format' => 'Jam mulai harus format HH:MM.',
                'end_time.required' => 'Jam selesai wajib diisi.',
                'end_time.date_format' => 'Jam selesai harus format HH:MM.',
                'end_time.after' => 'Jam selesai harus setelah jam mulai.',
            ])->validate();

            if ($kind === 'update_activity') {
                return [
                    ...$validated,
                    'kind' => 'update_activity',
                    'id' => trim((string) ($action['id'] ?? '')),
                ];
            }

            return [
                ...$validated,
                'kind' => 'activity',
            ];
        }

        if ($kind === 'restore_transaction') {
            return ['kind' => 'restore_transaction'];
        }

        if ($kind !== 'transaction') {
            throw ValidationException::withMessages([
                'actions' => 'Jenis data tidak dikenal.',
            ]);
        }

        $validated = Validator::make($action, [
            'name' => ['required', 'string', 'max:120'],
            'amount' => ['required', 'integer', 'min:1', 'max:999999999999'],
            'date' => ['required', 'date'],
            'type' => ['required', Rule::in(['income', 'expense'])],
            'expense_type' => ['nullable', Rule::in(['harian', 'bulanan'])],
            'is_routine' => ['sometimes', 'boolean'],
        ], [
            'name.required' => 'Nama transaksi wajib diisi.',
            'name.max' => 'Nama transaksi terlalu panjang.',
            'amount.required' => 'Nominal wajib diisi.',
            'amount.integer' => 'Nominal harus berupa angka.',
            'amount.min' => 'Nominal harus lebih dari 0.',
            'amount.max' => 'Nominal terlalu besar.',
            'date.required' => 'Tanggal wajib diisi.',
            'date.date' => 'Tanggal tidak valid.',
            'type.required' => 'Jenis transaksi wajib diisi.',
            'type.in' => 'Jenis transaksi tidak valid.',
        ])->validate();

        $isExpense = $validated['type'] === 'expense';

        return [
            ...$validated,
            'kind' => 'transaction',
            'expense_type' => $isExpense ? ($validated['expense_type'] ?? 'harian') : null,
            'is_routine' => (bool) ($validated['is_routine'] ?? false),
        ];
    }

    /**
     * @param  array<string, mixed>  $action
     */
    private function create(User $user, array $action): string
    {
        if ($action['kind'] === 'update_saving') {
            $saving = $this->findSaving($user, (string) $action['id']);

            $saving->update([
                'name' => $action['name'],
                'amount' => (int) $action['amount'],
            ]);

            return 'Ubah tabungan '.$saving->name.' Rp '.number_format($saving->amount, 0, ',', '.');
        }

        if ($action['kind'] === 'delete_saving') {
            $saving = $this->findSaving($user, (string) $action['id']);

            $label = $saving->name.' Rp '.number_format($saving->amount, 0, ',', '.');
            $saving->delete();

            return 'Hapus tabungan '.$label;
        }

        if ($action['kind'] === 'delete_transaction') {
            $transaction = $action['id'] === ''
                ? null
                : $user->transactions()->whereKey($action['id'])->first();

            if (! $transaction) {
                throw ValidationException::withMessages([
                    'actions' => 'Data yang mau dihapus tidak ditemukan atau sudah dihapus.',
                ]);
            }

            $label = $this->label($transaction);
            $transaction->delete();

            return 'Hapus '.$label.'. Minta "kembalikan" jika salah hapus.';
        }

        if ($action['kind'] === 'restore_transaction') {
            $transaction = $user->transactions()->onlyTrashed()->latest('deleted_at')->first();

            if (! $transaction) {
                throw ValidationException::withMessages([
                    'actions' => 'Tidak ada data terhapus yang bisa dikembalikan.',
                ]);
            }

            $transaction->restore();

            return 'Kembalikan '.$this->label($transaction);
        }

        if ($action['kind'] === 'note') {
            $user->calendarNotes()->create([
                'title' => $action['title'],
                'date' => $action['date'],
            ]);

            return 'Catatan "'.$action['title'].'" tanggal '.$this->formatDate((string) $action['date']);
        }

        if ($action['kind'] === 'update_activity') {
            $activity = $this->findActivity($user, (string) $action['id']);

            $activity->update([
                'name' => $action['name'],
                'type' => $action['type'],
                'date' => $action['date'],
                'start_time' => $action['start_time'],
                'end_time' => $action['end_time'],
            ]);

            return 'Ubah kegiatan '.$this->activityLabel($activity);
        }

        if ($action['kind'] === 'delete_activity') {
            $activity = $this->findActivity($user, (string) $action['id']);

            $label = $this->activityLabel($activity);
            $activity->delete();

            return 'Hapus kegiatan '.$label;
        }

        if ($action['kind'] === 'activity') {
            $activity = $user->activities()->create([
                'name' => $action['name'],
                'type' => $action['type'],
                'date' => $action['date'],
                'start_time' => $action['start_time'],
                'end_time' => $action['end_time'],
            ]);

            return 'Kegiatan '.$this->activityLabel($activity);
        }

        if ($action['kind'] === 'saving') {
            $user->savings()->create([
                'name' => $action['name'],
                'amount' => (int) $action['amount'],
            ]);

            return 'Tabungan '.$action['name'].' Rp '.number_format((int) $action['amount'], 0, ',', '.');
        }

        $user->transactions()->create([
            'name' => $action['name'],
            'amount' => (int) $action['amount'],
            'date' => $action['date'],
            'type' => $action['type'],
            'expense_type' => $action['expense_type'],
            'is_routine' => $action['is_routine'],
        ]);

        return ($action['type'] === 'income' ? 'Pemasukan ' : 'Pengeluaran ')
            .$action['name'].' Rp '.number_format((int) $action['amount'], 0, ',', '.')
            .' tanggal '.$this->formatDate((string) $action['date']);
    }

    private function findSaving(User $user, string $id): Saving
    {
        $saving = $id === '' ? null : $user->savings()->whereKey($id)->first();

        if (! $saving) {
            throw ValidationException::withMessages([
                'actions' => 'Tabungan tidak ditemukan atau sudah dihapus.',
            ]);
        }

        return $saving;
    }

    private function findActivity(User $user, string $id): Activity
    {
        $activity = $id === '' ? null : $user->activities()->whereKey($id)->first();

        if (! $activity) {
            throw ValidationException::withMessages([
                'actions' => 'Kegiatan tidak ditemukan atau sudah dihapus.',
            ]);
        }

        return $activity;
    }

    private function activityLabel(Activity $activity): string
    {
        return $activity->name.' ('.$activity->typeLabel().') tanggal '.$this->formatDate($activity->date->toDateString())
            .' jam '.substr((string) $activity->start_time, 0, 5).'-'.substr((string) $activity->end_time, 0, 5);
    }

    private function label(Transaction $transaction): string
    {
        return ($transaction->type === 'income' ? 'pemasukan ' : 'pengeluaran ')
            .$transaction->name.' Rp '.number_format($transaction->amount, 0, ',', '.')
            .' tanggal '.$this->formatDate($transaction->date->toDateString());
    }

    private function formatDate(string $date): string
    {
        return Carbon::parse($date)->locale('id')->translatedFormat('d F Y');
    }
}
