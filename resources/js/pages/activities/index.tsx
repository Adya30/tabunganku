import { Head, router, useForm, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { type FormEvent, useState } from 'react';
import {
    destroy as destroyActivity,
    store as storeActivity,
    update as updateActivity,
} from '@/actions/App/Http/Controllers/ActivityController';
import ConfirmModal from '@/components/confirm-modal';
import FormInput from '@/components/form-input';
import { AlertIcon, TrashIcon } from '@/components/icons';
import AppLayout from '@/layouts/app-layout';
import { formatDate } from '@/lib/format';
import { staggerContainer, staggerItem } from '@/lib/motion';

type Activity = {
    id: string;
    name: string;
    type: 'rutin' | 'harian';
    date: string;
    start_time: string;
    end_time: string;
    google_calendar_url: string;
};

type ActivitiesProps = {
    activities: Activity[];
    today: string;
};

export default function Activities({ activities, today }: ActivitiesProps) {
    const { flash } = usePage().props;
    const [editing, setEditing] = useState<Activity | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Activity | null>(null);
    const form = useForm({
        name: '',
        type: 'harian' as 'rutin' | 'harian',
        date: today,
        start_time: '08:00',
        end_time: '09:00',
    });

    function resetForm() {
        setEditing(null);
        form.setData({
            name: '',
            type: 'harian',
            date: today,
            start_time: '08:00',
            end_time: '09:00',
        });
        form.clearErrors();
    }

    function startEdit(activity: Activity) {
        setEditing(activity);
        form.setData({
            name: activity.name,
            type: activity.type,
            date: activity.date,
            start_time: activity.start_time,
            end_time: activity.end_time,
        });
        form.clearErrors();
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (editing) {
            form.put(updateActivity.url(editing.id), {
                preserveScroll: true,
                onSuccess: () => resetForm(),
            });

            return;
        }

        form.post(storeActivity.url(), {
            preserveScroll: true,
            onSuccess: () => {
                form.setData('name', '');
                form.clearErrors();
            },
        });
    }

    function confirmRemove() {
        if (!deleteTarget) {
            return;
        }

        const target = deleteTarget;
        setDeleteTarget(null);

        if (editing?.id === target.id) {
            resetForm();
        }

        router.delete(destroyActivity.url(target.id), {
            preserveScroll: true,
        });
    }

    return (
        <>
            <Head title="Kegiatan" />
            <AppLayout title="Kegiatan">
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
                        <div className="grid gap-4 md:grid-cols-2">
                            <FormInput
                                id="activity-name"
                                name="name"
                                label="Nama kegiatan"
                                placeholder="Contoh: Olahraga pagi, rapat kerja"
                                value={form.data.name}
                                onChange={(event) =>
                                    form.setData('name', event.target.value)
                                }
                                error={form.errors.name}
                                required
                                icon={
                                    <i
                                        className="fa-solid fa-pen-to-square"
                                        aria-hidden="true"
                                    />
                                }
                            />

                            <div className="space-y-1">
                                <label
                                    htmlFor="activity-type"
                                    className="block text-sm font-medium text-navy-900"
                                >
                                    Jenis kegiatan
                                </label>
                                <select
                                    id="activity-type"
                                    name="type"
                                    value={form.data.type}
                                    onChange={(event) =>
                                        form.setData(
                                            'type',
                                            event.target.value as
                                                | 'rutin'
                                                | 'harian',
                                        )
                                    }
                                    className="h-11 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-4 text-sm text-navy-900 transition outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                                >
                                    <option value="harian">Harian</option>
                                    <option value="rutin">Rutin</option>
                                </select>
                                {form.errors.type ? (
                                    <p className="text-xs text-red-600">
                                        {form.errors.type}
                                    </p>
                                ) : null}
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                            <FormInput
                                id="activity-date"
                                name="date"
                                type="date"
                                label="Tanggal"
                                value={form.data.date}
                                onChange={(event) =>
                                    form.setData('date', event.target.value)
                                }
                                error={form.errors.date}
                                required
                                icon={
                                    <i
                                        className="fa-solid fa-calendar-days"
                                        aria-hidden="true"
                                    />
                                }
                            />
                            <FormInput
                                id="activity-start"
                                name="start_time"
                                type="time"
                                label="Jam mulai"
                                value={form.data.start_time}
                                onChange={(event) =>
                                    form.setData(
                                        'start_time',
                                        event.target.value,
                                    )
                                }
                                error={form.errors.start_time}
                                required
                                icon={
                                    <i
                                        className="fa-solid fa-clock"
                                        aria-hidden="true"
                                    />
                                }
                            />
                            <FormInput
                                id="activity-end"
                                name="end_time"
                                type="time"
                                label="Jam selesai"
                                value={form.data.end_time}
                                onChange={(event) =>
                                    form.setData('end_time', event.target.value)
                                }
                                error={form.errors.end_time}
                                required
                                icon={
                                    <i
                                        className="fa-solid fa-clock"
                                        aria-hidden="true"
                                    />
                                }
                            />
                        </div>

                        <div className="flex flex-wrap gap-2">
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
                                        className={`fa-solid ${
                                            editing
                                                ? 'fa-floppy-disk'
                                                : 'fa-plus'
                                        }`}
                                        aria-hidden="true"
                                    />
                                )}
                                {editing
                                    ? 'Simpan perubahan'
                                    : 'Simpan kegiatan'}
                            </button>
                            {editing ? (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="flex h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                                >
                                    Batal
                                </button>
                            ) : null}
                        </div>
                    </motion.form>

                    <motion.section
                        variants={staggerItem}
                        className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="text-lg font-semibold text-navy-900">
                                Daftar kegiatan
                            </h2>
                            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                                <i
                                    className="fa-solid fa-clock"
                                    aria-hidden="true"
                                />
                                {activities.length} kegiatan
                            </span>
                        </div>

                        {activities.length === 0 ? (
                            <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center">
                                <i
                                    className="fa-solid fa-calendar-plus text-xl text-slate-400"
                                    aria-hidden="true"
                                />
                                <p className="mt-2 text-sm text-slate-600">
                                    Belum ada kegiatan. Tambahkan lewat form di
                                    atas.
                                </p>
                            </div>
                        ) : (
                            <ul className="mt-4 divide-y divide-slate-100">
                                <AnimatePresence initial={false}>
                                    {activities.map((activity) => (
                                        <motion.li
                                            key={activity.id}
                                            layout
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: -12 }}
                                            transition={{
                                                duration: 0.2,
                                                ease: 'easeOut',
                                            }}
                                            className="flex flex-wrap items-center justify-between gap-3 py-3"
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <span className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                                                    <span className="text-sm leading-none font-semibold">
                                                        {Number(
                                                            activity.date.slice(
                                                                8,
                                                                10,
                                                            ),
                                                        )}
                                                    </span>
                                                    <span className="mt-0.5 text-[9px] leading-none uppercase">
                                                        {formatDate(
                                                            activity.date,
                                                        )
                                                            .split(' ')
                                                            .slice(1, 2)[0]
                                                            ?.slice(0, 3)}
                                                    </span>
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
                                                        · {activity.start_time}–
                                                        {activity.end_time}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex shrink-0 items-center gap-1.5">
                                                <a
                                                    href={
                                                        activity.google_calendar_url
                                                    }
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    title="Tambah ke Google Calendar"
                                                    className="flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-navy-900"
                                                >
                                                    <i
                                                        className="fa-solid fa-calendar-plus"
                                                        aria-hidden="true"
                                                    />
                                                    Google Calendar
                                                </a>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        startEdit(activity)
                                                    }
                                                    title="Ubah kegiatan"
                                                    aria-label={`Ubah ${activity.name}`}
                                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-brand-50 hover:text-brand-700"
                                                >
                                                    <i
                                                        className="fa-solid fa-pen"
                                                        aria-hidden="true"
                                                    />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setDeleteTarget(
                                                            activity,
                                                        )
                                                    }
                                                    title="Hapus kegiatan"
                                                    aria-label={`Hapus ${activity.name}`}
                                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                                                >
                                                    <TrashIcon />
                                                </button>
                                            </div>
                                        </motion.li>
                                    ))}
                                </AnimatePresence>
                            </ul>
                        )}
                    </motion.section>
                </motion.div>

                <ConfirmModal
                    open={deleteTarget !== null}
                    title="Hapus kegiatan?"
                    description={
                        <>
                            Kegiatan{' '}
                            <strong className="font-semibold text-navy-900">
                                &ldquo;{deleteTarget?.name}&rdquo;
                            </strong>{' '}
                            akan dihapus dari daftar dan kalender.
                        </>
                    }
                    confirmLabel="Ya, hapus"
                    cancelLabel="Batal"
                    onConfirm={confirmRemove}
                    onCancel={() => setDeleteTarget(null)}
                />
            </AppLayout>
        </>
    );
}
