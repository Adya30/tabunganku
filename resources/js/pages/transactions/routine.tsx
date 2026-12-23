import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import TransactionList from '@/components/transaction-list';
import AppLayout from '@/layouts/app-layout';
import { formatRupiah } from '@/lib/format';
import { fadeUp, staggerContainer, staggerItem } from '@/lib/motion';
import type { Transaction } from '@/types/finance';

type RoutineProps = {
    transactions: Transaction[];
    totalRoutine: number;
    totalRoutineIncome: number;
};

export default function Routine({
    transactions,
    totalRoutine,
    totalRoutineIncome,
}: RoutineProps) {
    const routineExpenses = transactions.filter(
        (transaction) => transaction.type === 'expense',
    );
    const routineIncomes = transactions.filter(
        (transaction) => transaction.type === 'income',
    );

    return (
        <>
            <Head title="Transaksi Rutin" />
            <AppLayout title="Transaksi rutin">
                <motion.section
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid gap-4 sm:grid-cols-2"
                >
                    <motion.div
                        variants={staggerItem}
                        className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-medium text-slate-600">
                                Total Pengeluaran Rutin
                            </p>
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-sm text-amber-700">
                                <i
                                    className="fa-solid fa-repeat"
                                    aria-hidden="true"
                                />
                            </span>
                        </div>
                        <p className="mt-3 text-2xl font-semibold tracking-tight text-navy-900">
                            {formatRupiah(totalRoutine)}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                            {routineExpenses.length} pengeluaran rutin tercatat.
                        </p>
                    </motion.div>
                    <motion.div
                        variants={staggerItem}
                        className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-medium text-slate-600">
                                Total Pemasukan Rutin
                            </p>
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-sm text-emerald-700">
                                <i
                                    className="fa-solid fa-repeat"
                                    aria-hidden="true"
                                />
                            </span>
                        </div>
                        <p className="mt-3 text-2xl font-semibold tracking-tight text-navy-900">
                            {formatRupiah(totalRoutineIncome)}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                            {routineIncomes.length} pemasukan rutin tercatat.
                        </p>
                    </motion.div>
                </motion.section>

                <motion.section
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                >
                    <h2 className="text-lg font-semibold text-navy-900">
                        Daftar pengeluaran rutin
                    </h2>
                    <TransactionList
                        transactions={routineExpenses}
                        emptyMessage="Belum ada pengeluaran rutin. Tandai pengeluaran sebagai rutin di menu Pencatatan."
                    />
                </motion.section>

                <motion.section
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                >
                    <h2 className="text-lg font-semibold text-navy-900">
                        Daftar pemasukan rutin
                    </h2>
                    <TransactionList
                        transactions={routineIncomes}
                        emptyMessage="Belum ada pemasukan rutin. Tandai pemasukan sebagai rutin di menu Pencatatan."
                    />
                </motion.section>
            </AppLayout>
        </>
    );
}
