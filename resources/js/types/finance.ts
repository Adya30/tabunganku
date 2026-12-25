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

export type TransactionFilters = {
    q: string;
    type: TransactionType | null;
    date: string | null;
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

export type NotificationKind = 'income' | 'expense' | 'calendar' | 'activity';

export type AppNotification = {
    id: string;
    kind: NotificationKind;
    name: string;
    amount: number | null;
    date: string;
    days_left: number | null;
    is_routine: boolean;
    time?: string | null;
    created_at: string;
};
