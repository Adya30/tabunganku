<?php

namespace App\Observers;

use App\Models\Activity;
use App\Models\CalendarNote;
use App\Models\Transaction;
use App\Models\User;
use App\Services\PushNotifier;
use Illuminate\Database\Eloquent\Model;

class PushNotificationObserver
{
    public function __construct(private readonly PushNotifier $notifier) {}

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
            $this->notifier->send(
                $user,
                'Kegiatan '.$model->typeLabel(),
                $model->name.' · '.$model->date->format('d/m/Y').' · '
                    .substr((string) $model->start_time, 0, 5).'-'
                    .substr((string) $model->end_time, 0, 5),
                '/activities',
            );

            return;
        }

        if ($model instanceof CalendarNote) {
            $this->notifier->send(
                $user,
                'Pengingat kalender',
                $model->title.' · '.$model->date->format('d/m/Y'),
                '/calendar',
            );
        }
    }
}
