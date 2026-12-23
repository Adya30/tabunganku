<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TransactionSummaryService
{
    public function forUser(User $user): array
    {
        $today = now()->toDateString();

        return [
            'todayDate' => $today,
            'today' => $this->period($user->transactions(), $today, $today),
            'month' => $this->period(
                $user->transactions(),
                now()->startOfMonth()->toDateString(),
                now()->endOfMonth()->toDateString(),
            ),
            'total' => $this->period($user->transactions()),
        ];
    }

    public function period(HasMany $query, ?string $start = null, ?string $end = null): array
    {
        $query->selectRaw(
            "COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as income, COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as expense"
        );

        if ($start !== null && $end !== null) {
            $query->whereDate('date', '>=', $start)->whereDate('date', '<=', $end);
        }

        $row = $query->toBase()->first();

        return [
            'income' => (int) ($row->income ?? 0),
            'expense' => (int) ($row->expense ?? 0),
        ];
    }
}
