import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    index as transactionsIndex,
} from '@/actions/App/Http/Controllers/TransactionController';
import SummaryCards from '@/components/summary-cards';
import TransactionList from '@/components/transaction-list';
import { index as savingsIndex } from '@/actions/App/Http/Controllers/SavingController';
import AppLayout from '@/layouts/app-layout';
import { fadeUp, staggerContainer, staggerItem } from '@/lib/motion';
import type { Summary, Transaction } from '@/types/finance';

type Saving = {
    id: string;
    name: string;
    amount: number;
    created_at: string;
};

type DashboardProps = {
    summary: Summary;
    recentTransactions: Transaction[];
    savings: Saving[];
};

export default function Dashboard({
    summary,
    recentTransactions,
    savings,
}: DashboardProps) {
    return (
        <>
            <Head title="Dashboard" />
            <AppLayout title="Ringkasan keuangan">
                <SummaryCards summary={summary} />

                <motion.section
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]"
                >
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-slate-600">
                            Total Tabungan
                        </p>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-sm text-brand-700">
                            <i
                                className="fa-solid fa-piggy-bank"
                                aria-hidden="true"
                            />
                        </span>
                    </div>
                    <p className="mt-3 text-2xl font-semibold tracking-tight text-navy-900">
                        {new Intl.NumberFormat('id-ID', {
                            style: 'currency',
                            currency: 'IDR',
                            maximumFractionDigits: 0,
                        }).format(
                            savings.reduce(
                                (sum, item) => sum + item.amount,
                                0,
                            ),
                        )}
                    </p>
                </motion.section>

                <motion.section
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-semibold text-navy-900">
                                Catatan terbaru
                            </h2>
                        </div>
                        <Link
                            href={transactionsIndex.url()}
                            className="text-sm font-medium text-brand-700 hover:underline"
                        >
                            Lihat semua
                        </Link>
                    </div>
                    <TransactionList
                        transactions={recentTransactions}
                        emptyMessage="Belum ada catatan. Mulai dari menu Pencatatan."
                    />
                </motion.section>
            </AppLayout>
        </>
    );
}
