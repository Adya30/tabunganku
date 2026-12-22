import { router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { index as transactionsIndex } from '@/actions/App/Http/Controllers/TransactionController';
import type {
    TransactionFilters as TransactionFilterValues,
    TransactionSort,
} from '@/types/finance';

type TransactionFiltersProps = {
    filters: TransactionFilterValues;
    resultCount: number;
};

const SORT_LABELS: Record<TransactionSort, string> = {
    terbaru: 'Terbaru',
    terlama: 'Terlama',
    nominal_terbesar: 'Nominal terbesar',
    nominal_terkecil: 'Nominal terkecil',
};

const selectClass =
    'h-11 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-sm text-navy-900 transition focus-visible:border-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600';

export default function TransactionFilters({
    filters,
    resultCount,
}: TransactionFiltersProps) {
    const [query, setQuery] = useState(filters.q);
    const [open, setOpen] = useState(false);
    const firstRender = useRef(true);

    const type = filters.type ?? '';
    const from = filters.from ?? '';
    const to = filters.to ?? '';
    const sort = filters.sort;

    const isFiltered =
        filters.q !== '' || type !== '' || from !== '' || to !== '';

    function apply(next: {
        q?: string;
        type?: string;
        from?: string;
        to?: string;
        sort?: TransactionSort;
    }) {
        const values = {
            q: next.q ?? query,
            type: next.type ?? type,
            from: next.from ?? from,
            to: next.to ?? to,
            sort: next.sort ?? sort,
        };

        const params: Record<string, string> = {};
        const trimmed = values.q.trim();

        if (trimmed !== '') {
            params.q = trimmed;
        }

        if (values.type !== '') {
            params.type = values.type;
        }

        if (values.from !== '') {
            params.from = values.from;
        }

        if (values.to !== '') {
            params.to = values.to;
        }

        if (values.sort !== 'terbaru') {
            params.sort = values.sort;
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
                className={`space-y-3 ${
                    open ? 'mt-3 block' : 'hidden'
                } sm:mt-0 sm:block`}
            >
                <div className="relative">
                    <i
                        className="fa-solid fa-magnifying-glass pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm text-slate-400"
                        aria-hidden="true"
                    />
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Cari nama catatan, contoh: makan"
                        aria-label="Cari nama catatan"
                        className="h-11 w-full rounded-xl border border-slate-200 bg-white pr-3 pl-10 text-sm text-navy-900 transition placeholder:text-slate-400 focus-visible:border-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                    />
                </div>

                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    <label className="space-y-1">
                        <span className="block text-xs font-medium text-slate-600">
                            Jenis
                        </span>
                        <select
                            value={type}
                            onChange={(event) =>
                                apply({ type: event.target.value })
                            }
                            className={selectClass}
                        >
                            <option value="">Semua jenis</option>
                            <option value="income">Pemasukan</option>
                            <option value="expense">Pengeluaran</option>
                        </select>
                    </label>

                    <label className="space-y-1">
                        <span className="block text-xs font-medium text-slate-600">
                            Dari tanggal
                        </span>
                        <input
                            type="date"
                            value={from}
                            onChange={(event) =>
                                apply({ from: event.target.value })
                            }
                            className={selectClass}
                        />
                    </label>

                    <label className="space-y-1">
                        <span className="block text-xs font-medium text-slate-600">
                            Sampai tanggal
                        </span>
                        <input
                            type="date"
                            value={to}
                            onChange={(event) =>
                                apply({ to: event.target.value })
                            }
                            className={selectClass}
                        />
                    </label>

                    <label className="space-y-1">
                        <span className="block text-xs font-medium text-slate-600">
                            Urutkan
                        </span>
                        <select
                            value={sort}
                            onChange={(event) =>
                                apply({
                                    sort: event.target.value as TransactionSort,
                                })
                            }
                            className={selectClass}
                        >
                            {(
                                Object.keys(SORT_LABELS) as TransactionSort[]
                            ).map((value) => (
                                <option key={value} value={value}>
                                    {SORT_LABELS[value]}
                                </option>
                            ))}
                        </select>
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
