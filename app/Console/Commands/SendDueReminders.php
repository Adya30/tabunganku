<?php

namespace App\Console\Commands;

use App\Models\Activity;
use App\Models\CalendarNote;
use App\Services\DueReminderNotifier;
use Illuminate\Console\Command;

class SendDueReminders extends Command
{
    protected $signature = 'reminders:send';

    protected $description = 'Kirim pengingat H-3, H-2, H-1, dan Hari H untuk kegiatan dan catatan kalender';

    public function handle(DueReminderNotifier $reminders): int
    {
        $start = now()->startOfDay()->toDateString();
        $end = now()->addDays(3)->startOfDay()->toDateString();
        $sent = 0;

        Activity::query()
            ->whereBetween('date', [$start, $end])
            ->with('user')
            ->each(function (Activity $activity) use ($reminders, &$sent): void {
                if ($reminders->sendActivity($activity)) {
                    $sent++;
                }
            });

        CalendarNote::query()
            ->whereBetween('date', [$start, $end])
            ->with('user')
            ->each(function (CalendarNote $note) use ($reminders, &$sent): void {
                if ($reminders->sendCalendarNote($note)) {
                    $sent++;
                }
            });

        $this->info('Pengingat terkirim: '.$sent.'.');

        return self::SUCCESS;
    }
}
