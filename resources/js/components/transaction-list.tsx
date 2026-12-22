import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { TrashIcon } from '@/components/icons';
import { formatDate, formatRupiah } from '@/lib/format';
import { staggerContainer, staggerItem } from '@/lib/motion';
import type { Transaction } from '@/types/finance';

type TransactionListProps = {
    transactions: Transaction[];
    emptyMessage?: string;
    onEdit?: (transaction: Transaction) => void;
    onDelete?: (transaction: Transaction) => void;
};

const MOBILE_PAGE_SIZE = 5;

function TypeBadge({ type }: { type: Transaction['type'] }) {
    const isIncome = type === 'income';

    return (
        <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
                isIncome
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-red-50 text-red-600'
            }`}
        >
            {isIncome ? 'Pemasukan' : 'Pengeluaran'}
        </span>
    );
}

function TransactionMeta({ transaction }: { transaction: Transaction }) {
    return (
        <>
            <TypeBadge type={transaction.type} />
            {transaction.type === 'expense' && transaction.expense_type ? (
                <span className="inline-flex items-center rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700 capitalize">
                    {transaction.expense_type}
                </span>
            ) : null}
            {transaction.is_routine ? (
                <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                    Rutin
                </span>
            ) : null}
        </>
    );
}

function TypeIcon({ type }: { type: Transaction['type'] }) {
    const isIncome = type === 'income';

    return (
        <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm ${
                isIncome
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-red-50 text-red-600'
            }`}
            aria-hidden="true"
        >
            <i
                className={`fa-solid ${
                    isIncome ? 'fa-arrow-down' : 'fa-arrow-up'
                }`}
            />
        </span>
    );
}

function Amount({
    transaction,
    className = '',
}: {
    transaction: Transaction;
    className?: string;
}) {
    const isIncome = transaction.type === 'income';

    return (
        <p
            className={`font-semibold whitespace-nowrap tabular-nums ${
                isIncome ? 'text-emerald-700' : 'text-red-600'
            } ${className}`}
        >
            {isIncome ? '+' : '-'} {formatRupiah(transaction.amount)}
        </p>
    );
}

function RowActions({
    transaction,
    onEdit,
    onDelete,
}: {
    transaction: Transaction;
    onEdit?: (transaction: Transaction) => void;
    onDelete?: (transaction: Transaction) => void;
}) {
    if (!onEdit && !onDelete) {
        return null;
    }

    return (
        <div className="flex items-center gap-1">
            {onEdit ? (
                <button
                    type="button"
                    onClick={() => onEdit(transaction)}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                    aria-label={`Edit ${transaction.name}`}
                    title="Edit"
                >
                    <i className="fa-solid fa-pen" aria-hidden="true" />
                </button>
            ) : null}
            {onDelete ? (
                <button
                    type="button"
                    onClick={() => onDelete(transaction)}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                    aria-label={`Hapus ${transaction.name}`}
                    title="Hapus"
                >
                    <TrashIcon />
                </button>
            ) : null}
        </div>
    );
}

export default function TransactionList({
    transactions,
    emptyMessage = 'Belum ada catatan.',
    onEdit,
    onDelete,
}: TransactionListProps) {
    const [page, setPage] = useState(0);
    const totalPages = Math.max(
        1,
        Math.ceil(transactions.length / MOBILE_PAGE_SIZE),
    );
    const currentPage = Math.min(page, totalPages - 1);
    const mobileTransactions = transactions.slice(
        currentPage * MOBILE_PAGE_SIZE,
        currentPage * MOBILE_PAGE_SIZE + MOBILE_PAGE_SIZE,
    );

    useEffect(() => {
        setPage(0);
    }, [transactions]);

    if (transactions.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-10 text-center"
            >
                <i
                    className="fa-solid fa-receipt text-2xl text-slate-400"
                    aria-hidden="true"
                />
                <p className="mt-3 text-sm text-slate-600">{emptyMessage}</p>
            </motion.div>
        );
    }

    const hasActions = Boolean(onEdit || onDelete);

    return (
        <div className="mt-4">
            <motion.ul
                key={currentPage}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-2.5 sm:hidden"
            >
                {mobileTransactions.map((transaction) => (
                    <motion.li
                        key={transaction.id}
                        variants={staggerItem}
                        className="rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
                    >
                        <div className="flex items-start gap-3">
                            <TypeIcon type={transaction.type} />
                            <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-3">
                                    <p className="min-w-0 text-sm font-semibold break-words text-navy-900">
                                        {transaction.name}
                                    </p>
                                    <Amount
                                        transaction={transaction}
                                        className="text-sm"
                                    />
                                </div>
                                <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                                    <span className="whitespace-nowrap">
                                        {formatDate(transaction.date)}
                                    </span>
                                    <TransactionMeta
                                        transaction={transaction}
                                    />
                                </div>
                                {hasActions ? (
                                    <div className="mt-2 flex items-center justify-end border-t border-slate-200 pt-2">
                                        <RowActions
                                            transaction={transaction}
                                            onEdit={onEdit}
                                            onDelete={onDelete}
                                        />
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </motion.li>
                ))}
            </motion.ul>

            {totalPages > 1 ? (
                <div className="mt-3 flex items-center justify-between gap-2 sm:hidden">
                    <button
                        type="button"
                        onClick={() =>
                            setPage((current) =>
                                Math.max(
                                    0,
                                    Math.min(current, totalPages - 1) - 1,
                                ),
                            )
                        }
                        disabled={currentPage === 0}
                        className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <i
                            className="fa-solid fa-chevron-left text-[10px]"
                            aria-hidden="true"
                        />
                        Sebelumnya
                    </button>
                    <div className="flex flex-wrap items-center justify-center gap-1">
                        {Array.from({ length: totalPages }, (_, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setPage(index)}
                                aria-label={`Halaman ${index + 1}`}
                                aria-current={
                                    currentPage === index ? 'page' : undefined
                                }
                                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                                    currentPage === index
                                        ? 'bg-brand-600 text-white'
                                        : 'text-slate-600 hover:bg-slate-100'
                                }`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={() =>
                            setPage((current) =>
                                Math.min(totalPages - 1, current + 1),
                            )
                        }
                        disabled={currentPage >= totalPages - 1}
                        className="flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Berikutnya
                        <i
                            className="fa-solid fa-chevron-right text-[10px]"
                            aria-hidden="true"
                        />
                    </button>
                </div>
            ) : null}

            <div className="hidden overflow-x-auto rounded-2xl border border-brand-100 bg-white shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:block">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead>
                        <tr className="border-b border-slate-300 bg-slate-100 text-[11px] tracking-wide text-slate-600 uppercase">
                            <th className="border-r border-slate-100 px-4 py-3 font-semibold last:border-r-0">
                                Keterangan
                            </th>
                            <th className="border-r border-slate-100 px-4 py-3 font-semibold last:border-r-0">
                                Tanggal
                            </th>
                            <th className="border-r border-slate-100 px-4 py-3 text-right font-semibold last:border-r-0">
                                Jumlah
                            </th>
                            {hasActions ? (
                                <th className="border-r border-slate-100 px-4 py-3 text-right font-semibold last:border-r-0">
                                    Aksi
                                </th>
                            ) : null}
                        </tr>
                    </thead>
                    <motion.tbody
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="divide-y divide-slate-200"
                    >
                        {transactions.map((transaction) => (
                            <motion.tr
                                key={transaction.id}
                                variants={staggerItem}
                                className="border-b border-slate-200 transition last:border-b-0 hover:bg-slate-50"
                            >
                                <td className="border-r border-slate-100 px-4 py-3 last:border-r-0">
                                    <div className="flex items-center gap-3">
                                        <TypeIcon type={transaction.type} />
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold break-words text-navy-900">
                                                {transaction.name}
                                            </p>
                                            <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                                <TransactionMeta
                                                    transaction={transaction}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="border-r border-slate-100 px-4 py-3 text-xs whitespace-nowrap text-slate-500 last:border-r-0">
                                    {formatDate(transaction.date)}
                                </td>
                                <td className="border-r border-slate-100 px-4 py-3 text-right last:border-r-0">
                                    <Amount
                                        transaction={transaction}
                                        className="text-sm"
                                    />
                                </td>
                                {hasActions ? (
                                    <td className="border-r border-slate-100 px-4 py-3 last:border-r-0">
                                        <div className="flex justify-end">
                                            <RowActions
                                                transaction={transaction}
                                                onEdit={onEdit}
                                                onDelete={onDelete}
                                            />
                                        </div>
                                    </td>
                                ) : null}
                            </motion.tr>
                        ))}
                    </motion.tbody>
                </table>
            </div>
        </div>
    );
}
