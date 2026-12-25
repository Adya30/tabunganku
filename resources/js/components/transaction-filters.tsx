import { router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { index as transactionsIndex } from '@/actions/App/Http/Controllers/TransactionController';
import type { TransactionFilters as TransactionFilterValues } from '@/types/finance';

type TransactionFiltersProps = {
    filters: TransactionFilterValues;
    resultCount: number;
};

const fieldClass =
    'h-11 w-full cursor-pointer rounded-xl border border-slate-200 bg-white text-sm text-navy-900 transition duration-200 outline-none placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-600 focus:ring-4 focus:ring-brand-100';

const labelClass = 'block text-xs font-medium text-slate-600';

export default function TransactionFilters({
    filters,
    resultCount,
}: TransactionFiltersProps) {
    const [query, setQuery] = useState(filters.q);
    const [open, setOpen] = useState(false);
    const firstRender = useRef(true);

    const type = filters.type ?? '';
    const date = filters.date ?? '';
    const isFiltered = filters.q !== '' || type !== '' || date !== '';

    function apply(next: { q?: string; type?: string; date?: string }) {
        const values = {
            q: next.q ?? query,
            type: next.type ?? type,
            date: next.date ?? date,
        };

        const params: Record<string, string> = {};
        const trimmed = values.q.trim();

        if (trimmed !== '') {
            params.q = trimmed;
        }

        if (values.type !== '') {
            params.type = values.type;
        }

        if (values.date !== '') {
            params.date = values.date;
        }

        router.get(transactionsIndex.url(), params, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }

    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;

            return;
        }

        const timer = setTimeout(() => apply({ q: query }), 350);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [query]);

    function reset() {
        setQuery('');
        firstRender.current = true;
        router.get(
            transactionsIndex.url(),
            {},
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    }

    return (
        <section
            className="mt-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]"
            aria-label="Cari dan saring catatan"
        >
            <button
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-expanded={open}
                aria-controls="transaction-filter-panel"
                className="flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium text-navy-900 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:hidden"
            >
                <span className="flex items-center gap-2">
                    <i
                        className="fa-solid fa-magnifying-glass text-brand-700"
                        aria-hidden="true"
                    />
                    Cari &amp; filter
                    {isFiltered ? (
                        <span
                            className="h-2 w-2 rounded-full bg-brand-600"
                            aria-label="Filter aktif"
                        />
                    ) : null}
                </span>
                <i
                    className={`fa-solid text-xs text-slate-400 ${
                        open ? 'fa-chevron-up' : 'fa-chevron-down'
                    }`}
                    aria-hidden="true"
                />
            </button>

            <div
                id="transaction-filter-panel"
                className={`space-y-3 ${open ? 'mt-3 block' : 'hidden'} sm:mt-0 sm:block`}
            >
                <div className="grid items-end gap-2 sm:grid-cols-2 lg:grid-cols-[1fr_200px_200px]">
                    <label className="space-y-1 sm:col-span-2 lg:col-span-1">
                        <span className={labelClass}>Cari</span>
                        <span className="relative block">
                            <i
                                className="fa-solid fa-magnifying-glass pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm text-slate-400"
                                aria-hidden="true"
                            />
                            <input
                                type="search"
                                value={query}
                                onChange={(event) =>
                                    setQuery(event.target.value)
                                }
                                placeholder="Nama catatan, contoh: makan"
                                className="h-11 w-full rounded-xl border border-slate-200 bg-white pr-4 pl-10 text-sm text-navy-900 transition duration-200 outline-none placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-600 focus:ring-4 focus:ring-brand-100"
                            />
                        </span>
                    </label>

                    <label className="space-y-1">
                        <span className={labelClass}>Jenis</span>
                        <span className="relative block">
                            <select
                                value={type}
                                onChange={(event) =>
                                    apply({ type: event.target.value })
                                }
                                className={`${fieldClass} cursor-pointer appearance-none pr-10 pl-4`}
                            >
                                <option value="">Semua jenis</option>
                                <option value="income">Pemasukan</option>
                                <option value="expense">Pengeluaran</option>
                            </select>
                            <i
                                className="fa-solid fa-chevron-down pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-xs text-brand-600"
                                aria-hidden="true"
                            />
                        </span>
                    </label>

                    <label className="space-y-1">
                        <span className={labelClass}>Tanggal</span>
                        <input
                            type="date"
                            value={date}
                            onChange={(event) =>
                                apply({ date: event.target.value })
                            }
                            className={`${fieldClass} px-4`}
                        />
                    </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <p>
                        {isFiltered
                            ? `${resultCount} catatan cocok dengan filter.`
                            : `${resultCount} catatan tersimpan.`}
                    </p>
                    {isFiltered ? (
                        <button
                            type="button"
                            onClick={reset}
                            className="flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                        >
                            <i
                                className="fa-solid fa-rotate-left text-[10px]"
                                aria-hidden="true"
                            />
                            Hapus filter
                        </button>
                    ) : null}
                </div>
            </div>
        </section>
    );
}
