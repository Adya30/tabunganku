import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { formatDate, formatRupiah } from '@/lib/format';
import type { AppNotification } from '@/types/finance';

const READ_KEY = 'tabunganku:notifications-read';
const DISMISSED_KEY = 'tabunganku:notifications-dismissed';

type NotificationBellProps = {
    notifications: AppNotification[];
};

function readTimestamp(): number {
    try {
        return Number(localStorage.getItem(READ_KEY) ?? 0);
    } catch {
        return 0;
    }
}

function readDismissed(): string[] {
    try {
        const raw = localStorage.getItem(DISMISSED_KEY);

        if (!raw) {
            return [];
        }

        const parsed: unknown = JSON.parse(raw);

        return Array.isArray(parsed)
            ? parsed.filter((item): item is string => typeof item === 'string')
            : [];
    } catch {
        return [];
    }
}

function calendarTitle(daysLeft: number | null): string {
    if (daysLeft === 0) {
        return 'Catatan kalender hari ini (Hari H)';
    }

    if (daysLeft !== null && daysLeft > 0) {
        return `Catatan kalender sudah dekat (H-${daysLeft})`;
    }

    return 'Catatan kalender';
}

export default function NotificationBell({
    notifications,
}: NotificationBellProps) {
    const [open, setOpen] = useState(false);
    const [readAt, setReadAt] = useState<number>(readTimestamp);
    const [dismissed, setDismissed] = useState<string[]>(readDismissed);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) {
            return;
        }

        function handlePointer(event: MouseEvent) {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        }

        function handleKey(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setOpen(false);
            }
        }

        document.addEventListener('mousedown', handlePointer);
        document.addEventListener('keydown', handleKey);

        return () => {
            document.removeEventListener('mousedown', handlePointer);
            document.removeEventListener('keydown', handleKey);
        };
    }, [open]);

    const visibleNotifications = notifications.filter(
        (item) => !dismissed.includes(item.id),
    );
    const unread = visibleNotifications.filter(
        (item) => new Date(item.created_at).getTime() > readAt,
    ).length;

    function dismissNotification(id: string) {
        if (dismissed.includes(id)) {
            return;
        }

        const next = [...dismissed, id].slice(-200);
        setDismissed(next);

        try {
            localStorage.setItem(DISMISSED_KEY, JSON.stringify(next));
        } catch {
            return;
        }
    }

    function toggleOpen() {
        if (open) {
            setOpen(false);

            return;
        }

        const now = Date.now();
        setOpen(true);
        setReadAt(now);

        try {
            localStorage.setItem(READ_KEY, String(now));
        } catch {
            return;
        }
    }

    return (
        <div ref={containerRef} className="relative">
            <button
                type="button"
                onClick={toggleOpen}
                title="Notifikasi"
                aria-label={`Notifikasi, ${unread} belum dibaca`}
                aria-expanded={open}
                className="icon-button relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
                <i className="fa-solid fa-bell" aria-hidden="true" />
                {unread > 0 ? (
                    <motion.span
                        key={unread > 9 ? '9+' : unread}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white"
                    >
                        {unread > 9 ? '9+' : unread}
                    </motion.span>
                ) : null}
            </button>

            <AnimatePresence>
                {open ? (
                    <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        style={{ transformOrigin: 'top right' }}
                        className="absolute top-12 right-0 z-50 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-xl"
                    >
                        <div className="flex items-center justify-between gap-2 border-b border-brand-100 px-4 py-3">
                            <p className="text-sm font-semibold text-navy-900">
                                Notifikasi
                            </p>
                            <span className="text-xs text-slate-500">
                                {visibleNotifications.length} catatan
                            </span>
                        </div>

                        {visibleNotifications.length === 0 ? (
                            <div className="px-4 py-8 text-center">
                                <i
                                    className="fa-solid fa-bell-slash text-xl text-slate-400"
                                    aria-hidden="true"
                                />
                                <p className="mt-2 text-sm text-slate-600">
                                    Belum ada notifikasi pemasukan, pengeluaran,
                                    atau kalender.
                                </p>
                            </div>
                        ) : (
                            <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                                {visibleNotifications.map((item) => {
                                    const income = item.kind === 'income';
                                    const calendar = item.kind === 'calendar';
                                    const daysLeft = item.days_left;
                                    const detail = calendar
                                        ? daysLeft === 0
                                            ? `Hari H · ${formatDate(item.date)}`
                                            : `H-${daysLeft} · ${formatDate(item.date)}`
                                        : `${income ? '+' : '-'} ${formatRupiah(
                                              item.amount ?? 0,
                                          )} · ${formatDate(item.date)}`;

                                    return (
                                        <li
                                            key={item.id}
                                            className="flex items-start gap-3 px-4 py-3"
                                        >
                                            <span
                                                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm ${
                                                    calendar
                                                        ? 'bg-brand-50 text-brand-700'
                                                        : income
                                                          ? 'bg-emerald-50 text-emerald-700'
                                                          : 'bg-red-50 text-red-600'
                                                }`}
                                            >
                                                <i
                                                    className={`fa-solid ${
                                                        calendar
                                                            ? 'fa-calendar-day'
                                                            : income
                                                              ? 'fa-arrow-trend-up'
                                                              : 'fa-arrow-trend-down'
                                                    }`}
                                                    aria-hidden="true"
                                                />
                                            </span>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium text-navy-900">
                                                    {calendar
                                                        ? calendarTitle(
                                                              daysLeft,
                                                          )
                                                        : income
                                                          ? 'Pemasukan masuk'
                                                          : 'Pengeluaran dicatat'}
                                                </p>
                                                <p className="truncate text-xs text-slate-500">
                                                    {item.name}
                                                </p>
                                                <p
                                                    className={`mt-1 text-xs font-semibold ${
                                                        calendar
                                                            ? 'text-brand-700'
                                                            : income
                                                              ? 'text-emerald-700'
                                                              : 'text-red-600'
                                                    }`}
                                                >
                                                    {detail}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    dismissNotification(item.id)
                                                }
                                                title="Hapus notifikasi"
                                                aria-label={`Hapus notifikasi ${item.name}`}
                                                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                            >
                                                <i
                                                    className="fa-solid fa-trash-can"
                                                    aria-hidden="true"
                                                />
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </div>
    );
}
