import { Head, router, useForm, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { type FormEvent, useState } from 'react';
import {
    destroy as destroyUser,
    store as storeUser,
    update as updateUser,
} from '@/actions/App/Http/Controllers/Admin/UserController';
import ConfirmModal from '@/components/confirm-modal';
import { AlertIcon } from '@/components/icons';
import FormInput from '@/components/form-input';
import AppLayout from '@/layouts/app-layout';
import { staggerContainer, staggerItem } from '@/lib/motion';

type AdminUser = {
    id: string;
    name: string;
    email: string;
    is_admin: boolean;
    created_at: string;
};

type AdminUsersProps = {
    users: AdminUser[];
};

export default function AdminUsers({ users }: AdminUsersProps) {
    const { flash } = usePage().props;
    const currentUserId = usePage().props.auth.user?.id ?? '';
    const [deleteTarget, setDeleteTarget] = useState<AdminUser | null>(null);
    const form = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        is_admin: false,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post(storeUser.url(), {
            onSuccess: () => form.reset(),
        });
    }

    function confirmDelete() {
        if (!deleteTarget) {
            return;
        }
        const target = deleteTarget;
        setDeleteTarget(null);
        router.delete(destroyUser.url(target.id), { preserveScroll: true });
    }

    return (
        <>
            <Head title="Kelola User" />
            <AppLayout title="Kelola user">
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
                    className="grid gap-6 lg:grid-cols-[400px_1fr] lg:items-start"
                >
                    <motion.form
                        variants={staggerItem}
                        onSubmit={submit}
                        className="space-y-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6"
                        noValidate
                    >
                        <h2 className="text-base font-semibold text-navy-900">
                            Tambah user baru
                        </h2>
                        <FormInput
                            id="name"
                            name="name"
                            label="Nama"
                            value={form.data.name}
                            onChange={(e) => form.setData('name', e.target.value)}
                            error={form.errors.name}
                            required
                        />
                        <FormInput
                            id="email"
                            name="email"
                            type="email"
                            label="Email"
                            value={form.data.email}
                            onChange={(e) => form.setData('email', e.target.value)}
                            error={form.errors.email}
                            required
                        />
                        <FormInput
                            id="password"
                            name="password"
                            type="password"
                            label="Password"
                            value={form.data.password}
                            onChange={(e) => form.setData('password', e.target.value)}
                            error={form.errors.password}
                            required
                        />
                        <FormInput
                            id="password_confirmation"
                            name="password_confirmation"
                            type="password"
                            label="Konfirmasi password"
                            value={form.data.password_confirmation}
                            onChange={(e) =>
                                form.setData('password_confirmation', e.target.value)
                            }
                            error={form.errors.password_confirmation}
                            required
                        />
                        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                            <input
                                type="checkbox"
                                checked={form.data.is_admin}
                                onChange={(e) =>
                                    form.setData('is_admin', e.target.checked)
                                }
                                className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-brand-600"
                            />
                            Jadikan admin
                        </label>
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {form.processing ? 'Menyimpan...' : 'Tambah user'}
                        </button>
                    </motion.form>

                    <motion.div variants={staggerItem}>
                        <div className="space-y-3">
                            {users.map((user) => (
                                <div
                                    key={user.id}
                                    className="flex items-center justify-between gap-3 rounded-2xl border border-brand-100 bg-white p-4"
                                >
                                    <div>
                                        <p className="font-semibold text-navy-900">
                                            {user.name}{' '}
                                            {user.is_admin ? (
                                                <span className="ml-2 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">
                                                    Admin
                                                </span>
                                            ) : null}
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            {user.email}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        {user.id !== currentUserId ? (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    router.patch(
                                                        updateUser.url(user.id),
                                                        {
                                                            is_admin:
                                                                !user.is_admin,
                                                        },
                                                        { preserveScroll: true },
                                                    )
                                                }
                                                className="rounded-lg border border-brand-200 px-3 py-1.5 text-sm text-brand-700 hover:bg-brand-50"
                                            >
                                                {user.is_admin
                                                    ? 'Hapus admin'
                                                    : 'Jadikan admin'}
                                            </button>
                                        ) : null}
                                        {!user.is_admin ? (
                                            <button
                                                type="button"
                                                onClick={() => setDeleteTarget(user)}
                                                className="rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
                                            >
                                                Hapus
                                            </button>
                                        ) : null}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </motion.section>

                <ConfirmModal
                    open={deleteTarget !== null}
                    title="Hapus user?"
                    description={
                        <>
                            User{' '}
                            <strong className="font-semibold text-navy-900">
                                &ldquo;{deleteTarget?.name}&rdquo;
                            </strong>{' '}
                            akan dihapus.
                        </>
                    }
                    confirmLabel="Ya, hapus"
                    cancelLabel="Batal"
                    onConfirm={confirmDelete}
                    onCancel={() => setDeleteTarget(null)}
                />
            </AppLayout>
        </>
    );
}