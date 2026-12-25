<?php

namespace App\Observers;

use App\Events\FinanceDataChanged;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Log;
use Throwable;

class FinanceBroadcastObserver
{
    public function created(Model $model): void
    {
        $this->send($model, 'created');
    }

    public function updated(Model $model): void
    {
        $this->send($model, 'updated');
    }

    public function deleted(Model $model): void
    {
        $this->send($model, 'deleted');
    }

    public function restored(Model $model): void
    {
        $this->send($model, 'restored');
    }

    private function send(Model $model, string $action): void
    {
        $userId = $model->getAttribute('user_id');

        if (! $userId) {
            return;
        }

        $kind = match ($model->getTable()) {
            'calendar_notes' => 'note',
            'activities' => 'activity',
            default => 'transaction',
        };

        try {
            FinanceDataChanged::dispatch((string) $userId, $kind.'.'.$action);
        } catch (Throwable $exception) {
            // Siaran realtime tidak boleh menghalangi simpan data dan notifikasi push.
            Log::warning('Siaran realtime gagal: '.$exception->getMessage());
        }
    }
}
