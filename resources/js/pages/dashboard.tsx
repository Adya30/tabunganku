import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    daily,
    index as transactionsIndex,
    monthly,
    routine,
} from '@/actions/App/Http/Controllers/TransactionController';
import SummaryCards from '@/components/summary-cards';
import TransactionList from '@/components/transaction-list';
import AppLayout from '@/layouts/app-layout';
import { fadeUp, staggerContainer, staggerItem } from '@/lib/motion';
import type { Summary, Transaction } from '@/types/finance';

type DashboardProps = {
    summary: Summary;
    recentTransactions: Transaction[];
};

export default function Dashboard({
    summary,
    recentTransactions,
}: DashboardProps) {
    const shortcuts = [
        {
            title: 'Pencatatan',
            description: 'Tambah, edit, dan hapus catatan keuangan.',
            href: transactionsIndex.url(),
            icon: 'fa-pen-to-square',
        },
        {
            title: 'Harian',
            description: 'Lihat pemasukan dan pengeluaran hari ini.',
            href: daily.url(),
            icon: 'fa-calendar-day',
        },
        {
            title: 'Bulanan',
            description: 'Lihat rekap keuangan bulan ini.',
            href: monthly.url(),
            icon: 'fa-calendar-days',
        },
        {
            title: 'Pengeluaran Rutin',
            description: 'Daftar pengeluaran rutin yang berulang.',
            href: routine.url(),
            icon: 'fa-repeat',
        },
    ];

    return (
        <>
            <Head title="Dashboard" />
            <AppLayout title="Ringkasan keuangan">
                <SummaryCards summary={summary} />

                <motion.section
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
                >
                    {shortcuts.map((item) => (
                        <motion.div key={item.href} variants={staggerItem}>
                            <Link
                                href={item.href}
                                className="group flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] transition hover:-translate-y-0.5 hover:border-brand-300"
                            >
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                                    <i
                                        className={`fa-solid ${item.icon}`}
                                        aria-hidden="true"
                                    />
                                </span>
                                <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-navy-900">
                                    {item.title}
                                    <i
                                        className="fa-solid fa-arrow-right text-[10px] text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600"
                                        aria-hidden="true"
                                    />
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                                    {item.description}
                                </p>
                            </Link>
                        </motion.div>
                    ))}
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
                            <p className="mt-1 text-sm text-slate-600">
                                5 catatan terakhir yang Anda simpan.
                            </p>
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
