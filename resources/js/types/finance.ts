export type TransactionType = 'income' | 'expense';

export type ExpenseType = 'harian' | 'bulanan';

export type Transaction = {
    id: string;
    name: string;
    amount: number;
    date: string;
    type: TransactionType;
    expense_type: ExpenseType | null;
    is_routine: boolean;
    created_at: string;
};

export type TransactionSort =
    | 'terbaru'
    | 'terlama'
    | 'nominal_terbesar'
    | 'nominal_terkecil';

export type TransactionFilters = {
    q: string;
    type: TransactionType | null;
    from: string | null;
    to: string | null;
    sort: TransactionSort;
};

export type SummaryPeriod = {
    income: number;
    expense: number;
};

export type Summary = {
    todayDate: string;
    today: SummaryPeriod;
    month: SummaryPeriod;
    total: SummaryPeriod;
};

export type NotificationKind = 'income' | 'expense' | 'calendar';

export type AppNotification = {
    id: string;
    kind: NotificationKind;
    name: string;
    amount: number | null;
    date: string;
    days_left: number | null;
    created_at: string;
};
