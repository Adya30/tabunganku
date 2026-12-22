import { Head, router, useForm, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { type FormEvent, useRef, useState } from 'react';
import {
    destroy as destroyTransaction,
    store as storeTransaction,
    update as updateTransaction,
} from '@/actions/App/Http/Controllers/TransactionController';
import ConfirmModal from '@/components/confirm-modal';
import { AlertIcon } from '@/components/icons';
import FormInput from '@/components/form-input';
import TransactionFilters from '@/components/transaction-filters';
import TransactionList from '@/components/transaction-list';
import AppLayout from '@/layouts/app-layout';
import { todayString } from '@/lib/format';
import { staggerContainer, staggerItem } from '@/lib/motion';
import type {
    Transaction,
    TransactionFilters as Filters,
} from '@/types/finance';

type TransactionsIndexProps = {
    transactions: Transaction[];
    filters: Filters;
};

export default function TransactionsIndex({
    transactions,
    filters,
}: TransactionsIndexProps) {
    const { flash } = usePage().props;
    const [editing, setEditing] = useState<Transaction | null>(null);
    const [formOpen, setFormOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<Transaction | null>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const form = useForm({
        name: '',
        amount: '',
        date: todayString(),
        type: 'expense' as 'income' | 'expense',
        expense_type: 'harian' as 'harian' | 'bulanan',
        is_routine: false,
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

    function startEdit(transaction: Transaction) {
        form.clearErrors();
        setEditing(transaction);
        setFormOpen(true);
        form.setData({
            name: transaction.name,
            amount: String(transaction.amount),
            date: transaction.date,
            type: transaction.type,
            expense_type: transaction.expense_type ?? 'harian',
            is_routine: transaction.is_routine,
        });
        if (window.matchMedia('(min-width: 1024px)').matches) {
            formRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const options = {
            preserveScroll: true,
            onSuccess: () => closeForm(),
        };

        if (editing) {
            form.put(updateTransaction.url(editing.id), options);
        } else {
            form.post(storeTransaction.url(), options);
        }
    }

    function remove(transaction: Transaction) {
        setDeleteTarget(transaction);
    }

    function confirmRemove() {
        if (!deleteTarget) {
            return;
        }

        if (editing?.id === deleteTarget.id) {
            resetForm();
        }

        const target = deleteTarget;
        setDeleteTarget(null);
        router.delete(destroyTransaction.url(target.id), {
            preserveScroll: true,
        });
    }

    return (
        <>
            <Head title="Pencatatan" />
            <AppLayout title="Pencatatan keuangan">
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
                        <div className="flex items-start justify-between gap-3">
                            <button
                                type="button"
                                onClick={closeForm}
                                aria-label="Tutup formulir"
                                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 lg:hidden"
                            >
                                <i
                                    className="fa-solid fa-xmark"
                                    aria-hidden="true"
                                />
                            </button>
                        </div>

                        <FormInput
                            id="name"
                            name="name"
                            label="Nama"
                            placeholder="Contoh: Gaji, makan siang"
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

                        <FormInput
                            id="date"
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

                        <div className="space-y-1.5">
                            <span className="block text-sm font-medium text-navy-900">
                                Jenis
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    onClick={() =>
                                        form.setData('type', 'income')
                                    }
                                    className={`flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${
                                        form.data.type === 'income'
                                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                    }`}
                                >
                                    <i
                                        className="fa-solid fa-arrow-trend-up"
                                        aria-hidden="true"
                                    />
                                    Pemasukan
                                </button>
                                <button
                                    type="button"
                                    onClick={() =>
                                        form.setData('type', 'expense')
                                    }
                                    className={`flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${
                                        form.data.type === 'expense'
                                            ? 'border-red-500 bg-red-50 text-red-700'
                                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                    }`}
                                >
                                    <i
                                        className="fa-solid fa-arrow-trend-down"
                                        aria-hidden="true"
                                    />
                                    Pengeluaran
                                </button>
                            </div>
                            {form.errors.type ? (
                                <p className="text-xs text-red-600">
                                    {form.errors.type}
                                </p>
                            ) : null}
                        </div>

                        {form.data.type === 'expense' ? (
                            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                                <div className="space-y-1.5">
                                    <span className="block text-sm font-medium text-navy-900">
                                        Jenis pengeluaran
                                    </span>
                                    <div className="grid grid-cols-2 gap-2">
                                        {(['harian', 'bulanan'] as const).map(
                                            (value) => (
                                                <button
                                                    key={value}
                                                    type="button"
                                                    onClick={() =>
                                                        form.setData(
                                                            'expense_type',
                                                            value,
                                                        )
                                                    }
                                                    className={`h-10 cursor-pointer rounded-lg border text-sm font-medium capitalize transition ${
                                                        form.data
                                                            .expense_type ===
                                                        value
                                                            ? 'border-brand-500 bg-white text-brand-700'
                                                            : 'border-slate-200 bg-white/60 text-slate-600 hover:bg-white'
                                                    }`}
                                                >
                                                    {value}
                                                </button>
                                            ),
                                        )}
                                    </div>
                                    {form.errors.expense_type ? (
                                        <p className="text-xs text-red-600">
                                            {form.errors.expense_type}
                                        </p>
                                    ) : null}
                                </div>

                                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                                    <input
                                        type="checkbox"
                                        checked={form.data.is_routine}
                                        onChange={(event) =>
                                            form.setData(
                                                'is_routine',
                                                event.target.checked,
                                            )
                                        }
                                        className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-brand-600"
                                    />
                                    Pengeluaran rutin
                                </label>
                            </div>
                        ) : null}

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
                                    : 'Simpan catatan'}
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
                            <h2 className="text-lg font-semibold text-navy-900">
                                Daftar catatan
                            </h2>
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
                        <TransactionFilters
                            filters={filters}
                            resultCount={transactions.length}
                        />
                        <TransactionList
                            transactions={transactions}
                            emptyMessage="Tidak ada catatan yang cocok. Coba ubah kata kunci atau filter."
                            onEdit={startEdit}
                            onDelete={remove}
                        />
                    </motion.div>
                </motion.section>

                <ConfirmModal
                    open={deleteTarget !== null}
                    title="Hapus catatan?"
                    description={
                        <>
                            Catatan{' '}
                            <strong className="font-semibold text-navy-900">
                                &ldquo;{deleteTarget?.name}&rdquo;
                            </strong>{' '}
                            akan dihapus permanen dan tidak bisa dikembalikan.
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
