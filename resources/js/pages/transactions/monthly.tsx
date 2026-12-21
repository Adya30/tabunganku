import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import SummaryCards from '@/components/summary-cards';
import TransactionList from '@/components/transaction-list';
import AppLayout from '@/layouts/app-layout';
import { fadeUp } from '@/lib/motion';
import type { Summary, Transaction } from '@/types/finance';

type MonthlyProps = {
    transactions: Transaction[];
    summary: Summary;
};

export default function Monthly({ transactions, summary }: MonthlyProps) {
    return (
        <>
            <Head title="Bulanan" />
            <AppLayout title="Dashboard bulanan">
                <SummaryCards summary={summary} />
                <motion.section
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                >
                    <h2 className="text-lg font-semibold text-navy-900">
                        Transaksi bulan ini
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                        {transactions.length} catatan tercatat bulan ini.
                    </p>
                    <TransactionList
                        transactions={transactions}
                        emptyMessage="Belum ada transaksi bulan ini."
                    />
                </motion.section>
            </AppLayout>
        </>
    );
}
