import { TrashIcon } from '@/components/icons';
import { formatDate, formatRupiah } from '@/lib/format';
import type { Transaction } from '@/types/finance';

type TransactionListProps = {
    transactions: Transaction[];
    emptyMessage?: string;
    onEdit?: (transaction: Transaction) => void;
    onDelete?: (transaction: Transaction) => void;
};

export default function TransactionList({
    transactions,
    emptyMessage = 'Belum ada catatan.',
    onEdit,
    onDelete,
}: TransactionListProps) {
    if (transactions.length === 0) {
        return (
            <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-10 text-center">
                <i
                    className="fa-solid fa-receipt text-2xl text-slate-400"
                    aria-hidden="true"
                />
                <p className="mt-3 text-sm text-slate-600">{emptyMessage}</p>
            </div>
        );
    }

    return (
        <ul className="mt-4 divide-y divide-slate-100">
            {transactions.map((transaction) => (
                <li
                    key={transaction.id}
                    className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <p className="truncate text-sm font-semibold text-navy-900">
                                {transaction.name}
                            </p>
                            <span
                                className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                                    transaction.type === 'income'
                                        ? 'bg-emerald-50 text-emerald-700'
                                        : 'bg-red-50 text-red-600'
                                }`}
                            >
                                {transaction.type === 'income'
                                    ? 'Pemasukan'
                                    : 'Pengeluaran'}
                            </span>
                            {transaction.type === 'expense' &&
                            transaction.expense_type ? (
                                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700 capitalize">
                                    {transaction.expense_type}
                                </span>
                            ) : null}
                            {transaction.is_routine ? (
                                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                                    Rutin
                                </span>
                            ) : null}
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                            {formatDate(transaction.date)}
                        </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <p
                            className={`text-sm font-semibold ${
                                transaction.type === 'income'
                                    ? 'text-emerald-700'
                                    : 'text-red-600'
                            }`}
                        >
                            {transaction.type === 'income' ? '+' : '-'}{' '}
                            {formatRupiah(transaction.amount)}
                        </p>
                        {onEdit || onDelete ? (
                            <div className="flex items-center gap-1">
                                {onEdit ? (
                                    <button
                                        type="button"
                                        onClick={() => onEdit(transaction)}
                                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                                        aria-label={`Edit ${transaction.name}`}
                                    >
                                        <i
                                            className="fa-solid fa-pen"
                                            aria-hidden="true"
                                        />
                                    </button>
                                ) : null}
                                {onDelete ? (
                                    <button
                                        type="button"
                                        onClick={() => onDelete(transaction)}
                                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                        aria-label={`Hapus ${transaction.name}`}
                                    >
                                        <TrashIcon />
                                    </button>
                                ) : null}
                            </div>
                        ) : null}
                    </div>
                </li>
            ))}
        </ul>
    );
}
