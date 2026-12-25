<?php

namespace App\Services;

use App\Models\Activity;
use App\Models\CalendarNote;
use App\Models\User;
use Carbon\CarbonInterface;
use Illuminate\Support\Facades\Cache;

class DueReminderNotifier
{
    public function __construct(private readonly PushNotifier $push) {}

    /**
     * Kirim pengingat kegiatan bila tanggalnya H-3 sampai Hari H.
     */
    public function sendActivity(Activity $activity): bool
    {
        $daysLeft = $this->daysLeft($activity->date);

        if ($daysLeft === null) {
            return false;
        }

        $user = $activity->user;

        if (! $user instanceof User) {
            return false;
        }

        if (! $this->markSent('activity', $activity->id)) {
            return false;
        }

        $time = substr((string) $activity->start_time, 0, 5).'-'.substr((string) $activity->end_time, 0, 5);

        $this->push->send(
            $user,
            $this->title('Kegiatan', $daysLeft),
            $activity->name.' · '.$time.' · '.$activity->date->format('d/m/Y'),
            '/activities',
        );

        return true;
    }

    /**
     * Kirim pengingat catatan kalender bila tanggalnya H-3 sampai Hari H.
     */
    public function sendCalendarNote(CalendarNote $note): bool
    {
        $daysLeft = $this->daysLeft($note->date);

        if ($daysLeft === null) {
            return false;
        }

        $user = $note->user;

        if (! $user instanceof User) {
            return false;
        }

        if (! $this->markSent('calendar-note', $note->id)) {
            return false;
        }

        $this->push->send(
            $user,
            $this->title('Catatan kalender', $daysLeft),
            $note->title.' · '.$note->date->format('d/m/Y'),
            '/calendar',
        );

        return true;
    }

    /**
     * Jumlah hari menuju tanggal. Null bila di luar H-3 sampai Hari H.
     */
    public function daysLeft(CarbonInterface $date): ?int
    {
        $daysLeft = (int) now()->startOfDay()->diffInDays($date->copy()->startOfDay());

        if ($daysLeft < 0 || $daysLeft > 3) {
            return null;
        }

        return $daysLeft;
    }

    private function title(string $label, int $daysLeft): string
    {
        if ($daysLeft === 0) {
            return $label.' hari ini (Hari H)';
        }

        return $label.' H-'.$daysLeft;
    }

    /**
     * Cegah pengingat yang sama terkirim dua kali dalam satu hari.
     */
    private function markSent(string $type, string $id): bool
    {
        $key = 'reminder:'.$type.':'.$id.':'.now()->toDateString();

        return Cache::add($key, true, now()->endOfDay());
    }
}
