import { Head, router, useForm, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { type FormEvent, useRef, useState } from 'react';
import {
    destroy as destroySaving,
    store as storeSaving,
    update as updateSaving,
} from '@/actions/App/Http/Controllers/SavingController';
import ConfirmModal from '@/components/confirm-modal';
import { AlertIcon } from '@/components/icons';
import FormInput from '@/components/form-input';
import AppLayout from '@/layouts/app-layout';
import { staggerContainer, staggerItem } from '@/lib/motion';

type Saving = {
    id: string;
    name: string;
    amount: number;
    created_at: string;
};

type SavingsIndexProps = {
    savings: Saving[];
};

export default function SavingsIndex({ savings }: SavingsIndexProps) {
    const { flash } = usePage().props;
    const [editing, setEditing] = useState<Saving | null>(null);
    const [formOpen, setFormOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<Saving | null>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const form = useForm({
        name: '',
        amount: '',
    });

    function resetForm() {
        form.reset();
        setEditing(null);
        form.clearErrors();
    }

    function openForm() {
        resetForm();
        setFormOpen(true);
    }

    function closeForm() {
        setFormOpen(false);
        resetForm();
    }

    function startEdit(saving: Saving) {
        form.clearErrors();
        setEditing(saving);
        setFormOpen(true);
        form.setData({
            name: saving.name,
            amount: String(saving.amount),
        });
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const options = {
            preserveScroll: true,
            onSuccess: () => closeForm(),
        };

        if (editing) {
            form.put(updateSaving.url(editing.id), options);
        } else {
            form.post(storeSaving.url(), options);
        }
    }

    function remove(saving: Saving) {
        setDeleteTarget(saving);
    }

    function confirmRemove() {
        if (!deleteTarget) {
            return;
        }

        const target = deleteTarget;
        setDeleteTarget(null);
        router.delete(destroySaving.url(target.id), {
            preserveScroll: true,
        });
    }

    return (
        <>
            <Head title="Tabungan" />
            <AppLayout title="Tabungan">
                {flash?.status ? (
                    <div
                        className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                        role="status"
                    >
                        <AlertIcon className="mt-0.5 h-5 w-5 shrink-0" />
                        <p>{flash.status}</p>
                    </div>
                ) : null}

                <motion.section
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid gap-6 lg:grid-cols-[380px_1fr] lg:items-start"
                >
                    {formOpen ? (
                        <div
                            className="fixed inset-0 z-50 bg-navy-900/40 backdrop-blur-sm lg:hidden"
                            aria-hidden="true"
                            onClick={closeForm}
                        />
                    ) : null}

                    <motion.form
                        ref={formRef}
                        variants={staggerItem}
                        onSubmit={submit}
                        className={`scroll-mt-4 space-y-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6 ${
                            formOpen
                                ? 'fixed inset-x-3 top-4 bottom-4 z-[60] overflow-y-auto'
                                : 'hidden'
                        } lg:static lg:z-auto lg:block lg:overflow-visible`}
                        noValidate
                    >
                        <FormInput
                            id="name"
                            name="name"
                            label="Nama"
                            placeholder="Contoh: Dana darurat"
                            value={form.data.name}
                            onChange={(event) =>
                                form.setData('name', event.target.value)
                            }
                            error={form.errors.name}
                            required
                            icon={
                                <i
                                    className="fa-solid fa-piggy-bank"
                                    aria-hidden="true"
                                />
                            }
                        />

                        <FormInput
                            id="amount"
                            name="amount"
                            type="number"
                            min={1}
                            inputMode="numeric"
                            label="Nominal (Rp)"
                            placeholder="50000"
                            value={form.data.amount}
                            onChange={(event) =>
                                form.setData('amount', event.target.value)
                            }
                            error={form.errors.amount}
                            required
                            icon={
                                <i
                                    className="fa-solid fa-money-bill-wave"
                                    aria-hidden="true"
                                />
                            }
                        />

                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {form.processing ? (
                                    <i
                                        className="fa-solid fa-spinner fa-spin"
                                        aria-hidden="true"
                                    />
                                ) : (
                                    <i
                                        className={
                                            editing
                                                ? 'fa-solid fa-check'
                                                : 'fa-solid fa-plus'
                                        }
                                        aria-hidden="true"
                                    />
                                )}
                                {editing
                                    ? 'Simpan perubahan'
                                    : 'Simpan tabungan'}
                            </button>
                            {editing ? (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="flex h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                                >
                                    Batal
                                </button>
                            ) : null}
                        </div>
                    </motion.form>

                    <motion.div variants={staggerItem}>
                        <div className="flex items-center justify-between gap-3">
                            <button
                                type="button"
                                onClick={openForm}
                                className="flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] lg:hidden"
                            >
                                <i
                                    className="fa-solid fa-plus"
                                    aria-hidden="true"
                                />
                                Tambah
                            </button>
                        </div>

                        <div className="mt-4 space-y-3">
                            {savings.length === 0 ? (
                                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
                                    Belum ada tabungan.
                                </div>
                            ) : (
                                savings.map((saving) => (
                                    <div
                                        key={saving.id}
                                        className="flex items-center justify-between gap-3 rounded-2xl border border-brand-100 bg-white p-4"
                                    >
                                        <div>
                                            <p className="font-semibold text-navy-900">
                                                {saving.name}
                                            </p>
                                            <p className="text-sm text-slate-500">
                                                Rp{' '}
                                                {saving.amount.toLocaleString(
                                                    'id-ID',
                                                )}
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    startEdit(saving)
                                                }
                                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    remove(saving)
                                                }
                                                className="rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </motion.div>
                </motion.section>

                <ConfirmModal
                    open={deleteTarget !== null}
                    title="Hapus tabungan?"
                    description={
                        <>
                            Tabungan{' '}
                            <strong className="font-semibold text-navy-900">
                                &ldquo;{deleteTarget?.name}&rdquo;
                            </strong>{' '}
                            akan dihapus.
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