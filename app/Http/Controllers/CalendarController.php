<?php

namespace App\Http\Controllers;

use App\Models\CalendarNote;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CalendarController extends Controller
{
    public function index(Request $request): Response
    {
        $year = (int) now()->year;

        $notes = $request->user()
            ->calendarNotes()
            ->whereYear('date', $year)
            ->orderBy('date')
            ->get(['id', 'title', 'date', 'created_at']);

        return Inertia::render('calendar', [
            'year' => $year,
            'today' => now()->toDateString(),
            'notes' => $notes,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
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
            'date.required' => 'Tanggal wajib diisi.',
            'date.date' => 'Tanggal tidak valid.',
            'date.after_or_equal' => 'Tanggal harus di tahun ini.',
            'date.before_or_equal' => 'Tanggal harus di tahun ini.',
        ]);

        $request->user()->calendarNotes()->create($validated);

        return back()->with('status', 'Catatan kalender berhasil disimpan.');
    }

    public function destroy(Request $request, CalendarNote $calendarNote): RedirectResponse
    {
        abort_unless($calendarNote->user_id === $request->user()->getKey(), 403);

        $calendarNote->delete();

        return back()->with('status', 'Catatan kalender berhasil dihapus.');
    }
}
