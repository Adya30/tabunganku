import { motion } from 'framer-motion';
import { formatDate, formatRupiah } from '@/lib/format';
import { staggerContainer, staggerItem } from '@/lib/motion';
import type { Summary } from '@/types/finance';

type SummaryCardsProps = {
    summary: Summary;
};

export default function SummaryCards({ summary }: SummaryCardsProps) {
    const totals = [
        {
            label: 'Total Pemasukan',
            value: formatRupiah(summary.total.income),
            icon: 'fa-arrow-trend-up',
            tone: 'bg-emerald-50 text-emerald-700',
            hint: 'Dari seluruh catatan',
        },
        {
            label: 'Total Pengeluaran',
            value: formatRupiah(summary.total.expense),
            icon: 'fa-arrow-trend-down',
            tone: 'bg-red-50 text-red-600',
            hint: 'Dari seluruh catatan',
        },
    ];

    const periods = [
        {
            label: 'Hari Ini',
            period: summary.today,
            note: formatDate(summary.todayDate),
        },
        { label: 'Bulan Ini', period: summary.month, note: null },
    ];

    return (
        <motion.section
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
            {totals.map((card) => (
                <motion.div
                    key={card.label}
                    variants={staggerItem}
                    className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]"
                >
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-slate-600">
                            {card.label}
                        </p>
                        <span
                            className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm ${card.tone}`}
                        >
                            <i
                                className={`fa-solid ${card.icon}`}
                                aria-hidden="true"
                            />
                        </span>
                    </div>
                    <p className="mt-3 text-2xl font-semibold tracking-tight text-navy-900">
                        {card.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{card.hint}</p>
                </motion.div>
            ))}

            {periods.map((card) => {
                const balance = card.period.income - card.period.expense;

                return (
                    <motion.div
                        key={card.label}
                        variants={staggerItem}
                        className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]"
                    >
                        <p className="text-sm font-medium text-slate-600">
                            {card.label}
                            {card.note ? (
                                <span className="ml-1 text-xs font-normal text-slate-400">
                                    {card.note}
                                </span>
                            ) : null}
                        </p>
                        <dl className="mt-3 space-y-1.5 text-sm">
                            <div className="flex items-center justify-between gap-2">
                                <dt className="text-slate-500">Pemasukan</dt>
                                <dd className="font-semibold text-emerald-700">
                                    {formatRupiah(card.period.income)}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                                <dt className="text-slate-500">Pengeluaran</dt>
                                <dd className="font-semibold text-red-600">
                                    {formatRupiah(card.period.expense)}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-1.5">
                                <dt className="text-slate-500">Selisih</dt>
                                <dd
                                    className={
                                        balance >= 0
                                            ? 'font-semibold text-navy-900'
                                            : 'font-semibold text-red-600'
                                    }
                                >
                                    {formatRupiah(balance)}
                                </dd>
                            </div>
                        </dl>
                    </motion.div>
                );
            })}
        </motion.section>
    );
}
