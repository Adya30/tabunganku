import { Head, router, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import {
    destroy as destroyAccess,
    store as storeAccess,
} from '@/actions/App/Http/Controllers/Admin/RbacController';
import { AlertIcon } from '@/components/icons';
import AppLayout from '@/layouts/app-layout';
import { staggerContainer, staggerItem } from '@/lib/motion';

type RbacUser = {
    id: string;
    name: string;
    email: string;
    is_admin: boolean;
};

type RbacFeature = {
    slug: string;
    label: string;
    users: { id: string; name: string; email: string }[];
};

type RbacProps = {
    features: RbacFeature[];
    users: RbacUser[];
};

export default function AdminRbac({ features, users }: RbacProps) {
    const { flash } = usePage().props;
    const [selected, setSelected] = useState<Record<string, string>>({});

    function addUser(feature: string) {
        const userId = selected[feature];

        if (!userId) {
            return;
        }

        router.post(
            storeAccess.url(feature),
            { user_id: userId },
            {
                preserveScroll: true,
                onSuccess: () =>
                    setSelected((current) => ({ ...current, [feature]: '' })),
            },
        );
    }

    function removeUser(feature: string, userId: string) {
        router.delete(destroyAccess.url({ feature, user: userId }), {
            preserveScroll: true,
        });
    }

    return (
        <>
            <Head title="Akses Fitur" />
            <AppLayout title="Akses Fitur">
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
                    className="space-y-4"
                >
                    {features.map((feature) => (
                        <motion.div
                            key={feature.slug}
                            variants={staggerItem}
                            className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-base font-semibold text-navy-900">
                                        {feature.label}
                                    </h2>
                                    <p className="text-xs text-slate-500">
                                        {feature.slug}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="relative block">
                                        <select
                                            value={selected[feature.slug] ?? ''}
                                            onChange={(e) =>
                                                setSelected((current) => ({
                                                    ...current,
                                                    [feature.slug]:
                                                        e.target.value,
                                                }))
                                            }
                                            className="h-11 cursor-pointer appearance-none rounded-xl border border-brand-200 bg-white pr-10 pl-4 text-sm font-medium text-navy-900 shadow-sm transition hover:border-brand-300 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                                        >
                                            <option value="">
                                                Pilih user...
                                            </option>
                                            {users.map((user) => (
                                                <option
                                                    key={user.id}
                                                    value={user.id}
                                                >
                                                    {user.name} ({user.email})
                                                </option>
                                            ))}
                                        </select>
                                        <i
                                            className="fa-solid fa-chevron-down pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-xs text-brand-600 transition"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => addUser(feature.slug)}
                                        className="flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                                    >
                                        <i
                                            className="fa-solid fa-plus"
                                            aria-hidden="true"
                                        />
                                        Tambah akses
                                    </button>
                                </div>
                            </div>

                            <div className="mt-4 space-y-2">
                                {feature.users.length === 0 ? (
                                    <p className="text-sm text-slate-500">
                                        Belum ada user dengan akses.
                                    </p>
                                ) : (
                                    feature.users.map((user) => (
                                        <div
                                            key={user.id}
                                            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
                                        >
                                            <div>
                                                <p className="text-sm font-medium text-navy-900">
                                                    {user.name}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    {user.email}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeUser(
                                                        feature.slug,
                                                        user.id,
                                                    )
                                                }
                                                className="rounded-lg border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </motion.div>
                    ))}
                </motion.section>
            </AppLayout>
        </>
    );
}
