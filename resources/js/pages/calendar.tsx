import { Head, router, useForm, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    type FormEvent,
    type PointerEvent as ReactPointerEvent,
    useMemo,
    useRef,
    useState,
} from 'react';
import {
    destroy as destroyCalendarNote,
    store as storeCalendarNote,
} from '@/actions/App/Http/Controllers/CalendarController';
import ConfirmModal from '@/components/confirm-modal';
import FormInput from '@/components/form-input';
import { AlertIcon, TrashIcon } from '@/components/icons';
import AppLayout from '@/layouts/app-layout';
import { formatDate } from '@/lib/format';
import { staggerContainer, staggerItem } from '@/lib/motion';

type CalendarNote = {
    id: string;
    title: string;
    date: string;
    created_at: string;
};

type CalendarActivity = {
    id: string;
    name: string;
    type: 'rutin' | 'harian';
    date: string;
    start_time: string;
    end_time: string;
    google_calendar_url: string;
};

type CalendarProps = {
    year: number;
    today: string;
    notes: CalendarNote[];
    activities: CalendarActivity[];
};

const MONTHS = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
];

const WEEKDAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

function pad(value: number): string {
    return String(value).padStart(2, '0');
}

function buildMonth(year: number, month: number): (string | null)[] {
    const first = new Date(year, month, 1);
    const startOffset = (first.getDay() + 6) % 7;
    const totalDays = new Date(year, month + 1, 0).getDate();
    const cells: (string | null)[] = [];

    for (let index = 0; index < startOffset; index++) {
        cells.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
        cells.push(`${year}-${pad(month + 1)}-${pad(day)}`);
    }

    while (cells.length % 7 !== 0) {
        cells.push(null);
    }

    return cells;
}

function initialMonthIndex(year: number, today: string): number {
    if (!today.startsWith(`${year}-`)) {
        return 0;
    }

    return Number(today.slice(5, 7)) - 1;
}

export default function Calendar({
    year,
    today,
    notes,
    activities,
}: CalendarProps) {
    const { flash } = usePage().props;
    const [selectedDate, setSelectedDate] = useState(today);
    const [monthIndex, setMonthIndex] = useState(() =>
        initialMonthIndex(year, today),
    );
    const [deleteTarget, setDeleteTarget] = useState<CalendarNote | null>(null);
    const swipeStart = useRef<{ x: number; y: number } | null>(null);
    const form = useForm({
        title: '',
        date: today,
    });

    const monthCells = useMemo(
        () => buildMonth(year, monthIndex),
        [year, monthIndex],
    );

    const noteDates = useMemo(
        () => new Set(notes.map((note) => note.date)),
        [notes],
    );

    const activityDates = useMemo(
        () => new Set(activities.map((activity) => activity.date)),
        [activities],
    );

    const monthPrefix = `${year}-${pad(monthIndex + 1)}`;
    const monthNotes = useMemo(
        () => notes.filter((note) => note.date.startsWith(monthPrefix)),
        [notes, monthPrefix],
    );
    const monthActivities = useMemo(
        () =>
            activities.filter((activity) =>
                activity.date.startsWith(monthPrefix),
            ),
        [activities, monthPrefix],
    );

    function goToMonth(next: number) {
        setMonthIndex(Math.min(11, Math.max(0, next)));
    }

    function selectDate(date: string) {
        setSelectedDate(date);
        form.setData('date', date);
    }

    function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
        if (event.pointerType === 'mouse' && event.button !== 0) {
            return;
        }

        swipeStart.current = { x: event.clientX, y: event.clientY };
    }

    function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
        const start = swipeStart.current;
        swipeStart.current = null;

        if (!start) {
            return;
        }

        const deltaX = event.clientX - start.x;
        const deltaY = event.clientY - start.y;

        if (Math.abs(deltaX) < 60 || Math.abs(deltaX) < Math.abs(deltaY)) {
            return;
        }

        goToMonth(deltaX < 0 ? monthIndex + 1 : monthIndex - 1);
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post(storeCalendarNote.url(), {
            preserveScroll: true,
            onSuccess: () => form.reset('title'),
        });
    }

    function removeNote(note: CalendarNote) {
        setDeleteTarget(note);
    }

    function confirmRemoveNote() {
        if (!deleteTarget) {
            return;
        }

        const target = deleteTarget;
        setDeleteTarget(null);
        router.delete(destroyCalendarNote.url(target.id), {
            preserveScroll: true,
        });
    }

    return (
        <>
            <Head title="Kalender" />
            <AppLayout title="Kalender">
                {flash?.status ? (
                    <div
                        className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                        role="status"
                    >
                        <AlertIcon className="mt-0.5 h-5 w-5 shrink-0" />
                        <p>{flash.status}</p>
                    </div>
                ) : null}

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="space-y-6"
                >
                    <motion.form
                        variants={staggerItem}
                        onSubmit={submit}
                        className="space-y-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6"
                        noValidate
                    >
                        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
                            <FormInput
                                id="calendar-title"
                                name="title"
                                label="Nama catatan"
                                placeholder="Contoh: Bayar cicilan, ulang tahun"
                                value={form.data.title}
                                onChange={(event) =>
                                    form.setData('title', event.target.value)
                                }
                                error={form.errors.title}
                                required
                                icon={
                                    <i
                                        className="fa-solid fa-pen-to-square"
                                        aria-hidden="true"
                                    />
                                }
                            />

                            <FormInput
                                id="calendar-date"
                                name="date"
                                type="date"
                                label="Tanggal"
                                value={form.data.date}
                                onChange={(event) => {
                                    setSelectedDate(event.target.value);
                                    form.setData('date', event.target.value);

                                    if (
                                        event.target.value.startsWith(
                                            `${year}-`,
                                        )
                                    ) {
                                        goToMonth(
                                            Number(
                                                event.target.value.slice(5, 7),
                                            ) - 1,
                                        );
                                    }
                                }}
                                error={form.errors.date}
                                required
                                min={`${year}-01-01`}
                                max={`${year}-12-31`}
                                icon={
                                    <i
                                        className="fa-solid fa-calendar-days"
                                        aria-hidden="true"
                                    />
                                }
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {form.processing ? (
                                <i
                                    className="fa-solid fa-spinner fa-spin"
                                    aria-hidden="true"
                                />
                            ) : (
                                <i
                                    className="fa-solid fa-plus"
                                    aria-hidden="true"
                                />
                            )}
                            Simpan catatan
                        </button>
                    </motion.form>

                    <motion.section
                        variants={staggerItem}
                        className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h2 className="text-lg font-semibold text-navy-900">
                                    {MONTHS[monthIndex]} {year}
                                </h2>
                                <p className="mt-1 text-sm text-slate-600">
                                    Geser kiri atau kanan untuk pindah bulan.
                                </p>
                            </div>
                            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                                <i
                                    className="fa-solid fa-calendar-day"
                                    aria-hidden="true"
                                />
                                Hari ini: {formatDate(today)}
                            </span>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3">
                            <button
                                type="button"
                                onClick={() => goToMonth(monthIndex - 1)}
                                disabled={monthIndex === 0}
                                aria-label="Bulan sebelumnya"
                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <i
                                    className="fa-solid fa-chevron-left"
                                    aria-hidden="true"
                                />
                            </button>
                            <p className="text-sm font-semibold text-navy-900">
                                {monthIndex + 1} / 12
                            </p>
                            <button
                                type="button"
                                onClick={() => goToMonth(monthIndex + 1)}
                                disabled={monthIndex === 11}
                                aria-label="Bulan berikutnya"
                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <i
                                    className="fa-solid fa-chevron-right"
                                    aria-hidden="true"
                                />
                            </button>
                        </div>

                        <div
                            className="mt-4 touch-pan-y"
                            onPointerDown={handlePointerDown}
                            onPointerUp={handlePointerUp}
                            onPointerCancel={() => {
                                swipeStart.current = null;
                            }}
                        >
                            <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-400 sm:gap-2">
                                {WEEKDAYS.map((day) => (
                                    <span key={day}>{day}</span>
                                ))}
                            </div>
                            <motion.div
                                key={monthPrefix}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.22, ease: 'easeOut' }}
                                className="mt-2 grid grid-cols-7 gap-1 sm:gap-2"
                            >
                                {monthCells.map((date, cellIndex) => {
                                    if (!date) {
                                        return (
                                            <span
                                                key={`blank-${cellIndex}`}
                                                className="h-12 sm:h-16"
                                            />
                                        );
                                    }

                                    const isToday = date === today;
                                    const isSelected = date === selectedDate;
                                    const hasNote = noteDates.has(date);
                                    const hasActivity =
                                        activityDates.has(date);

                                    return (
                                        <button
                                            key={date}
                                            type="button"
                                            onClick={() => selectDate(date)}
                                            aria-label={`Pilih tanggal ${formatDate(date)}`}
                                            aria-pressed={isSelected}
                                            className={`relative flex h-12 w-full cursor-pointer items-center justify-center rounded-xl text-sm font-medium transition sm:h-16 ${
                                                isSelected
                                                    ? 'bg-brand-600 text-white'
                                                    : isToday
                                                      ? 'bg-brand-50 text-brand-700 ring-1 ring-brand-300'
                                                      : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                                            }`}
                                        >
                                            {Number(date.slice(8, 10))}
                                            {hasNote ? (
                                                <span
                                                    className={`absolute bottom-1.5 h-1.5 w-1.5 rounded-full ${
                                                        isSelected
                                                            ? 'bg-white'
                                                            : 'bg-brand-600'
                                                    }`}
                                                />
                                            ) : null}
                                            {hasActivity ? (
                                                <span
                                                    className={`absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full ${
                                                        isSelected
                                                            ? 'bg-amber-200'
                                                            : 'bg-amber-500'
                                                    }`}
                                                />
                                            ) : null}
                                        </button>
                                    );
                                })}
                            </motion.div>
                        </div>

                        <div className="mt-6 border-t border-slate-100 pt-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="text-sm font-semibold text-navy-900">
                                    Kegiatan {MONTHS[monthIndex]} {year}
                                </h3>
                                <a
                                    href="/activities"
                                    className="text-xs font-medium text-brand-700 hover:underline"
                                >
                                    Kelola kegiatan
                                </a>
                            </div>
                            <p className="mt-1 text-xs text-slate-500">
                                {monthActivities.length} kegiatan di bulan ini.
                            </p>

                            {monthActivities.length === 0 ? (
                                <div className="mt-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center">
                                    <i
                                        className="fa-solid fa-clock text-xl text-slate-400"
                                        aria-hidden="true"
                                    />
                                    <p className="mt-2 text-sm text-slate-600">
                                        Belum ada kegiatan di bulan ini.
                                    </p>
                                </div>
                            ) : (
                                <ul className="mt-3 divide-y divide-slate-100">
                                    {monthActivities.map((activity) => (
                                        <li
                                            key={activity.id}
                                            className="flex flex-wrap items-center justify-between gap-3 py-3"
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                                                    <i
                                                        className="fa-solid fa-clock"
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                                <div className="min-w-0">
                                                    <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-navy-900">
                                                        <span className="truncate">
                                                            {activity.name}
                                                        </span>
                                                        <span
                                                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                                                activity.type ===
                                                                'rutin'
                                                                    ? 'bg-amber-50 text-amber-700'
                                                                    : 'bg-brand-50 text-brand-700'
                                                            }`}
                                                        >
                                                            {activity.type ===
                                                            'rutin'
                                                                ? 'Rutin'
                                                                : 'Harian'}
                                                        </span>
                                                    </p>
                                                    <p className="mt-0.5 text-xs text-slate-500">
                                                        {formatDate(
                                                            activity.date,
                                                        )}{' '}
                                                        · {activity.start_time}
                                                        –{activity.end_time}
                                                    </p>
                                                </div>
                                            </div>
                                            <a
                                                href={
                                                    activity.google_calendar_url
                                                }
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                title="Tambah ke Google Calendar"
                                                className="flex h-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-navy-900"
                                            >
                                                <i
                                                    className="fa-solid fa-calendar-plus"
                                                    aria-hidden="true"
                                                />
                                                Google Calendar
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="mt-6 border-t border-slate-100 pt-5">
                            <h3 className="text-sm font-semibold text-navy-900">
                                Catatan {MONTHS[monthIndex]} {year}
                            </h3>
                            <p className="mt-1 text-xs text-slate-500">
                                {monthNotes.length} catatan ditandai.
                            </p>

                            {monthNotes.length === 0 ? (
                                <div className="mt-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center">
                                    <i
                                        className="fa-solid fa-calendar-plus text-xl text-slate-400"
                                        aria-hidden="true"
                                    />
                                    <p className="mt-2 text-sm text-slate-600">
                                        Belum ada catatan di bulan ini.
                                    </p>
                                </div>
                            ) : (
                                <ul className="mt-3 divide-y divide-slate-100">
                                    <AnimatePresence initial={false}>
                                        {monthNotes.map((note) => (
                                            <motion.li
                                                key={note.id}
                                                layout
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, x: -12 }}
                                                transition={{
                                                    duration: 0.2,
                                                    ease: 'easeOut',
                                                }}
                                                className="flex items-center justify-between gap-3 py-3"
                                            >
                                                <div className="flex min-w-0 items-center gap-3">
                                                    <span className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                                                        <span className="text-sm leading-none font-semibold">
                                                            {Number(
                                                                note.date.slice(
                                                                    8,
                                                                    10,
                                                                ),
                                                            )}
                                                        </span>
                                                        <span className="mt-0.5 text-[9px] leading-none uppercase">
                                                            {MONTHS[
                                                                monthIndex
                                                            ]?.slice(0, 3)}
                                                        </span>
                                                    </span>
                                                    <div className="min-w-0">
                                                        <p className="truncate text-sm font-medium text-navy-900">
                                                            {note.title}
                                                        </p>
                                                        <p className="mt-0.5 text-xs text-slate-500">
                                                            {formatDate(
                                                                note.date,
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        removeNote(note)
                                                    }
                                                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                                                    aria-label={`Hapus ${note.title}`}
                                                    title="Hapus catatan"
                                                >
                                                    <TrashIcon />
                                                </button>
                                            </motion.li>
                                        ))}
                                    </AnimatePresence>
                                </ul>
                            )}
                        </div>
                    </motion.section>
                </motion.div>

                <ConfirmModal
                    open={deleteTarget !== null}
                    title="Hapus catatan kalender?"
                    description={
                        <>
                            Catatan{' '}
                            <strong className="font-semibold text-navy-900">
                                &ldquo;{deleteTarget?.title}&rdquo;
                            </strong>{' '}
                            akan dihapus dari kalender.
                        </>
                    }
                    confirmLabel="Ya, hapus"
                    cancelLabel="Batal"
                    onConfirm={confirmRemoveNote}
                    onCancel={() => setDeleteTarget(null)}
                />
            </AppLayout>
        </>
    );
}
