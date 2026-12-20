<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Services\TransactionSummaryService;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class TransactionController extends Controller
{
    public function __construct(private readonly TransactionSummaryService $summary) {}

    public function index(Request $request): Response
    {
        return $this->page($request, 'transactions/index', $this->transactions($request));
    }

    public function daily(Request $request): Response
    {
        $today = now()->toDateString();

        $transactions = $this->transactions($request)
            ->filter(fn (Transaction $transaction): bool => $transaction->date->toDateString() === $today)
            ->values();

        return $this->page($request, 'transactions/daily', $transactions);
    }

    public function monthly(Request $request): Response
    {
        $transactions = $this->transactions($request)
            ->filter(fn (Transaction $transaction): bool => $transaction->date->isSameMonth(now()))
            ->values();

        return $this->page($request, 'transactions/monthly', $transactions);
    }

    public function routine(Request $request): Response
    {
        $transactions = $this->transactions($request)
            ->where('type', 'expense')
            ->where('is_routine', true)
            ->values();

        return $this->page($request, 'transactions/routine', $transactions, [
            'totalRoutine' => (int) $transactions->sum('amount'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->user()->transactions()->create($this->validated($request));

        return back()->with('status', 'Catatan berhasil disimpan.');
    }

    public function update(Request $request, Transaction $transaction): RedirectResponse
    {
        abort_unless($transaction->user_id === $request->user()->getKey(), 403);

        $transaction->update($this->validated($request));

        return back()->with('status', 'Catatan berhasil diperbarui.');
    }

    public function destroy(Request $request, Transaction $transaction): RedirectResponse
    {
        abort_unless($transaction->user_id === $request->user()->getKey(), 403);

        $transaction->delete();

        return back()->with('status', 'Catatan berhasil dihapus.');
    }

    private function transactions(Request $request): Collection
    {
        return $request->user()
            ->transactions()
            ->orderByDesc('date')
            ->orderByDesc('created_at')
            ->get(['id', 'name', 'amount', 'date', 'type', 'expense_type', 'is_routine', 'created_at']);
    }

    private function page(Request $request, string $component, Collection $transactions, array $extra = []): Response
    {
        return Inertia::render($component, [
            'transactions' => $transactions,
            'summary' => $this->summary->forUser($request->user()),
            ...$extra,
        ]);
    }

    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'amount' => ['required', 'integer', 'min:1', 'max:999999999999'],
            'date' => ['required', 'date'],
            'type' => ['required', Rule::in(['income', 'expense'])],
            'expense_type' => [
                'nullable',
                Rule::in(['harian', 'bulanan']),
                Rule::requiredIf($request->input('type') === 'expense'),
            ],
            'is_routine' => ['sometimes', 'boolean'],
        ], [
            'name.required' => 'Nama wajib diisi.',
            'name.max' => 'Nama terlalu panjang.',
            'amount.required' => 'Nominal wajib diisi.',
            'amount.integer' => 'Nominal harus berupa angka.',
            'amount.min' => 'Nominal harus lebih dari 0.',
            'amount.max' => 'Nominal terlalu besar.',
            'date.required' => 'Tanggal wajib diisi.',
            'date.date' => 'Tanggal tidak valid.',
            'type.required' => 'Pilih jenis catatan.',
            'type.in' => 'Jenis catatan tidak valid.',
            'expense_type.required' => 'Pilih jenis pengeluaran.',
            'expense_type.in' => 'Jenis pengeluaran tidak valid.',
        ]);

        $isExpense = $validated['type'] === 'expense';

        $validated['expense_type'] = $isExpense ? $validated['expense_type'] : null;
        $validated['is_routine'] = $isExpense && (bool) ($validated['is_routine'] ?? false);

        return $validated;
    }
}
