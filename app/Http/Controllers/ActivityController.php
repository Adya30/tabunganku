<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ActivityController extends Controller
{
    public function index(Request $request): Response
    {
        $activities = $request->user()
            ->activities()
            ->orderBy('date')
            ->orderBy('start_time')
            ->get(['id', 'name', 'type', 'date', 'start_time', 'end_time', 'created_at'])
            ->map(fn (Activity $activity): array => $this->payload($activity));

        return Inertia::render('activities/index', [
            'activities' => $activities,
            'today' => now()->toDateString(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->user()->activities()->create($this->validated($request));

        return back()->with('status', 'Kegiatan berhasil disimpan.');
    }

    public function update(Request $request, Activity $activity): RedirectResponse
    {
        abort_unless($activity->user_id === $request->user()->getKey(), 403);

        $activity->update($this->validated($request));

        return back()->with('status', 'Kegiatan berhasil diperbarui.');
    }

    public function destroy(Request $request, Activity $activity): RedirectResponse
    {
        abort_unless($activity->user_id === $request->user()->getKey(), 403);

        $activity->delete();

        return back()->with('status', 'Kegiatan berhasil dihapus.');
    }

    /**
     * @return array<string, mixed>
     */
    private function payload(Activity $activity): array
    {
        return [
            'id' => $activity->id,
            'name' => $activity->name,
            'type' => $activity->type,
            'date' => $activity->date->toDateString(),
            'start_time' => $this->shortTime((string) $activity->start_time),
            'end_time' => $this->shortTime((string) $activity->end_time),
            'google_calendar_url' => $activity->googleCalendarUrl(),
        ];
    }

    private function shortTime(string $time): string
    {
        return substr($time, 0, 5);
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request): array
    {
        return $request->validate([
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
            'type.required' => 'Pilih jenis kegiatan.',
            'type.in' => 'Jenis kegiatan tidak valid.',
            'date.required' => 'Tanggal wajib diisi.',
            'date.date' => 'Tanggal tidak valid.',
            'date.after_or_equal' => 'Tanggal harus di tahun ini.',
            'date.before_or_equal' => 'Tanggal harus di tahun ini.',
            'start_time.required' => 'Jam mulai wajib diisi.',
            'start_time.date_format' => 'Jam mulai tidak valid.',
            'end_time.required' => 'Jam selesai wajib diisi.',
            'end_time.date_format' => 'Jam selesai tidak valid.',
            'end_time.after' => 'Jam selesai harus setelah jam mulai.',
        ]);
    }
}
