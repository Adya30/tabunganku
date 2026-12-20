import { Head } from '@inertiajs/react';
import SummaryCards from '@/components/summary-cards';
import TransactionList from '@/components/transaction-list';
import AppLayout from '@/layouts/app-layout';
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
                <section className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6">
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
                </section>
            </AppLayout>
        </>
    );
}
