<?php

namespace App\Http\Controllers;

use App\Models\Saving;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SavingController extends Controller
{
    public function index(Request $request): Response
    {
        $savings = $request->user()
            ->savings()
            ->orderByDesc('created_at')
            ->get(['id', 'name', 'amount', 'created_at']);

        return Inertia::render('savings/index', [
            'savings' => $savings,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'amount' => ['required', 'integer', 'min:1', 'max:999999999999'],
        ], [
            'name.required' => 'Nama wajib diisi.',
            'name.max' => 'Nama terlalu panjang.',
            'amount.required' => 'Nominal wajib diisi.',
            'amount.integer' => 'Nominal harus berupa angka.',
            'amount.min' => 'Nominal harus lebih dari 0.',
            'amount.max' => 'Nominal terlalu besar.',
        ]);

        $request->user()->savings()->create($validated);

        return back()->with('status', 'Tabungan berhasil disimpan.');
    }

    public function update(Request $request, Saving $saving): RedirectResponse
    {
        abort_unless($saving->user_id === $request->user()->getKey(), 403);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'amount' => ['required', 'integer', 'min:1', 'max:999999999999'],
        ], [
            'name.required' => 'Nama wajib diisi.',
            'name.max' => 'Nama terlalu panjang.',
            'amount.required' => 'Nominal wajib diisi.',
            'amount.integer' => 'Nominal harus berupa angka.',
            'amount.min' => 'Nominal harus lebih dari 0.',
            'amount.max' => 'Nominal terlalu besar.',
        ]);

        $saving->update($validated);

        return back()->with('status', 'Tabungan berhasil diperbarui.');
    }

    public function destroy(Request $request, Saving $saving): RedirectResponse
    {
        abort_unless($saving->user_id === $request->user()->getKey(), 403);

        $saving->delete();

        return back()->with('status', 'Tabungan berhasil dihapus.');
    }
}
