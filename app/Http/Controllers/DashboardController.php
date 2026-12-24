<?php

namespace App\Http\Controllers;

use App\Services\TransactionSummaryService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(private readonly TransactionSummaryService $summary) {}

    public function __invoke(Request $request): Response
    {
        $recentTransactions = $request->user()
            ->transactions()
            ->orderByDesc('date')
            ->orderByDesc('created_at')
            ->limit(5)
            ->get(['id', 'name', 'amount', 'date', 'type', 'expense_type', 'is_routine', 'created_at']);

        $savings = $request->user()
            ->savings()
            ->orderByDesc('created_at')
            ->get(['id', 'name', 'amount', 'created_at']);

        return Inertia::render('dashboard', [
            'summary' => $this->summary->forUser($request->user()),
            'recentTransactions' => $recentTransactions,
            'savings' => $savings,
        ]);
    }
}
