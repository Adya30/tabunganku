<?php

namespace App\Observers;

use App\Models\Activity;
use App\Models\CalendarNote;
use App\Models\Transaction;
use App\Models\User;
use App\Services\DueReminderNotifier;
use App\Services\PushNotifier;
use Illuminate\Database\Eloquent\Model;

class PushNotificationObserver
{
    public function __construct(
        private readonly PushNotifier $notifier,
        private readonly DueReminderNotifier $reminders,
    ) {}

    public function created(Model $model): void
    {
        $user = $model->getRelationValue('user');

        if (! $user instanceof User) {
            return;
        }

        if ($model instanceof Transaction) {
            $isIncome = $model->type === 'income';
            $label = $isIncome ? 'Pemasukan' : 'Pengeluaran';
            $amount = 'Rp '.number_format($model->amount, 0, ',', '.');

            if ($model->is_routine) {
                $this->notifier->send(
                    $user,
                    $isIncome ? 'Pemasukan rutin' : 'Pengeluaran rutin',
                    $label.' '.$amount.' · '.$model->name,
                    '/transactions/routine',
                );

                return;
            }

            $this->notifier->send(
                $user,
                'Catatan baru',
                $label.' '.$amount.' · '.$model->name,
                '/transactions',
            );

            return;
        }

        if ($model instanceof Activity) {
            $this->reminders->sendActivity($model);

            return;
        }

        if ($model instanceof CalendarNote) {
            $this->reminders->sendCalendarNote($model);
        }
    }

    public function updated(Model $model): void
    {
        if ($model instanceof Activity) {
            $this->reminders->sendActivity($model);

            return;
        }

        if ($model instanceof CalendarNote) {
            $this->reminders->sendCalendarNote($model);
        }
    }
}
