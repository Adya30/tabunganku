import { Head, router, useForm, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { type FormEvent, useEffect, useState } from 'react';
import {
    destroy as destroyCredential,
    options as registerOptions,
    store as registerStore,
} from '@/actions/App/Http/Controllers/Auth/WebAuthnCredentialController';
import { update as updateProfile } from '@/actions/App/Http/Controllers/ProfileController';
import ConfirmModal from '@/components/confirm-modal';
import FormInput from '@/components/form-input';
import {
    AlertIcon,
    DeviceIcon,
    EyeIcon,
    EyeOffIcon,
    FingerprintIcon,
    LockIcon,
    MailIcon,
    TrashIcon,
} from '@/components/icons';
import AppLayout from '@/layouts/app-layout';
import { formatDeviceDate } from '@/lib/format';
import { errorMessage, postJson } from '@/lib/http';
import { staggerContainer, staggerItem } from '@/lib/motion';
import {
    type CreationOptionsJson,
    createPasskey,
    fingerprintErrorMessage,
    isPlatformAuthenticatorAvailable,
    isWebAuthnSupported,
} from '@/lib/webauthn';

type Credential = {
    id: string;
    name: string;
    transports: string[] | null;
    last_used_at: string | null;
    created_at: string;
};

type ProfileProps = {
    credentials: Credential[];
};

export default function Profile({ credentials }: ProfileProps) {
    const { auth, flash } = usePage().props;
    const [editingAccount, setEditingAccount] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const accountForm = useForm({
        email: auth.user?.email ?? '',
        password: '',
        password_confirmation: '',
    });
    const [available, setAvailable] = useState<boolean | null>(null);
    const [loading, setLoading] = useState(false);
    const [removingId, setRemovingId] = useState<string | null>(null);
    const [credentialToRemove, setCredentialToRemove] =
        useState<Credential | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        if (!isWebAuthnSupported()) {
            setAvailable(false);

            return;
        }

        void isPlatformAuthenticatorAvailable().then((supported) => {
            if (active) {
                setAvailable(supported);
            }
        });

        return () => {
            active = false;
        };
    }, []);

    async function activateFingerprint() {
        setError(null);
        setMessage(null);
        setLoading(true);

        try {
            const options = await postJson<{ publicKey: CreationOptionsJson }>(
                registerOptions.url(),
                {},
            );
            const credential = await createPasskey(options.publicKey);
            const result = await postJson<{ message: string }>(
                registerStore.url(),
                credential,
            );

            setMessage(result.message);
            router.reload({ only: ['credentials'] });
        } catch (caught) {
            const rawMessage = errorMessage(
                caught,
                'Pendaftaran sidik jari gagal. Coba lagi.',
            );

            if (caught instanceof DOMException) {
                const fingerprintMessage = fingerprintErrorMessage(caught);

                if (fingerprintMessage) {
                    setError(fingerprintMessage);
                }
            } else {
                setError(rawMessage);
            }
        } finally {
            setLoading(false);
        }
    }

    function saveAccount(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        accountForm.patch(updateProfile.url(), {
            preserveScroll: true,
            onSuccess: () => {
                accountForm.reset('password', 'password_confirmation');
                setShowPassword(false);
                setEditingAccount(false);
            },
        });
    }

    function startEditAccount() {
        accountForm.clearErrors();
        accountForm.setData({
            email: auth.user?.email ?? '',
            password: '',
            password_confirmation: '',
        });
        setShowPassword(false);
        setEditingAccount(true);
    }

    function cancelEditAccount() {
        accountForm.clearErrors();
        accountForm.setData({
            email: auth.user?.email ?? '',
            password: '',
            password_confirmation: '',
        });
        setShowPassword(false);
        setEditingAccount(false);
    }

    function removeCredential(credential: Credential) {
        setCredentialToRemove(credential);
    }

    function confirmRemoveCredential() {
        if (!credentialToRemove) {
            return;
        }

        const target = credentialToRemove;
        setCredentialToRemove(null);
        setError(null);
        setMessage(null);
        setRemovingId(target.id);

        router.delete(destroyCredential.url(target.id), {
            preserveScroll: true,
            onFinish: () => setRemovingId(null),
        });
    }

    return (
        <>
            <Head title="Profil" />
            <AppLayout title="Profil">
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
                    <motion.section
                        variants={staggerItem}
                        className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6"
                    >
                        <div className="flex items-center gap-4">
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-xl text-brand-700">
                                <i
                                    className="fa-solid fa-user"
                                    aria-hidden="true"
                                />
                            </span>
                            <div className="min-w-0">
                                <h2 className="truncate text-lg font-semibold text-navy-900">
                                    {auth.user?.name}
                                </h2>
                                <p className="truncate text-sm text-slate-600">
                                    {auth.user?.email}
                                </p>
                            </div>
                        </div>
                    </motion.section>

                    <motion.section
                        variants={staggerItem}
                        className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6"
                    >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-navy-900">
                                    {editingAccount
                                        ? 'Edit informasi akun'
                                        : 'Informasi akun'}
                                </h2>
                                <p className="mt-1 text-sm text-slate-600">
                                    {editingAccount
                                        ? 'Ganti email atau password tanpa memasukkan password lama. Kosongkan kolom password jika tidak ingin menggantinya.'
                                        : 'Email dan password yang dipakai untuk masuk ke akun.'}
                                </p>
                            </div>
                            {!editingAccount ? (
                                <button
                                    type="button"
                                    onClick={startEditAccount}
                                    className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                                >
                                    <i
                                        className="fa-solid fa-pen"
                                        aria-hidden="true"
                                    />
                                    Edit
                                </button>
                            ) : null}
                        </div>

                        {!editingAccount ? (
                            <div className="mt-5 grid max-w-xl gap-3 sm:grid-cols-2">
                                <div className="rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3">
                                    <p className="text-xs font-medium text-slate-500">
                                        Email
                                    </p>
                                    <p className="mt-1 truncate text-sm font-semibold text-navy-900">
                                        {auth.user?.email}
                                    </p>
                                </div>
                                <div className="rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3">
                                    <p className="text-xs font-medium text-slate-500">
                                        Password
                                    </p>
                                    <p className="mt-1 text-sm font-semibold tracking-widest text-navy-900">
                                        ••••••••
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <form
                                onSubmit={saveAccount}
                                className="mt-5 max-w-xl space-y-4"
                                noValidate
                            >
                                <FormInput
                                    id="profile-email"
                                    name="email"
                                    type="email"
                                    label="Email"
                                    placeholder="nama@email.com"
                                    autoComplete="email"
                                    required
                                    value={accountForm.data.email}
                                    onChange={(event) =>
                                        accountForm.setData(
                                            'email',
                                            event.target.value,
                                        )
                                    }
                                    error={accountForm.errors.email}
                                    icon={<MailIcon className="h-5 w-5" />}
                                    hint="Email ini dipakai untuk masuk ke akun."
                                />

                                <FormInput
                                    id="profile-password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    label="Password baru"
                                    placeholder="Minimal 8 karakter"
                                    autoComplete="new-password"
                                    value={accountForm.data.password}
                                    onChange={(event) =>
                                        accountForm.setData(
                                            'password',
                                            event.target.value,
                                        )
                                    }
                                    error={accountForm.errors.password}
                                    icon={<LockIcon className="h-5 w-5" />}
                                    hint="Kosongkan jika tidak ingin mengganti password."
                                    trailing={
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(
                                                    (current) => !current,
                                                )
                                            }
                                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                                            aria-label={
                                                showPassword
                                                    ? 'Sembunyikan password'
                                                    : 'Tampilkan password'
                                            }
                                        >
                                            {showPassword ? (
                                                <EyeOffIcon className="h-5 w-5" />
                                            ) : (
                                                <EyeIcon className="h-5 w-5" />
                                            )}
                                        </button>
                                    }
                                />

                                <FormInput
                                    id="profile-password-confirmation"
                                    name="password_confirmation"
                                    type={showPassword ? 'text' : 'password'}
                                    label="Konfirmasi password baru"
                                    placeholder="Ulangi password baru"
                                    autoComplete="new-password"
                                    value={
                                        accountForm.data.password_confirmation
                                    }
                                    onChange={(event) =>
                                        accountForm.setData(
                                            'password_confirmation',
                                            event.target.value,
                                        )
                                    }
                                    error={
                                        accountForm.errors.password_confirmation
                                    }
                                    icon={<LockIcon className="h-5 w-5" />}
                                />

                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="submit"
                                        disabled={accountForm.processing}
                                        className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {accountForm.processing ? (
                                            <i
                                                className="fa-solid fa-spinner fa-spin"
                                                aria-hidden="true"
                                            />
                                        ) : (
                                            <i
                                                className="fa-solid fa-check"
                                                aria-hidden="true"
                                            />
                                        )}
                                        Simpan perubahan
                                    </button>
                                    <button
                                        type="button"
                                        onClick={cancelEditAccount}
                                        className="flex h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                                    >
                                        Batal
                                    </button>
                                </div>
                            </form>
                        )}
                    </motion.section>

                    <motion.section
                        variants={staggerItem}
                        className="rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6"
                    >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex gap-4">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                                    <FingerprintIcon className="h-6 w-6" />
                                </span>
                                <div>
                                    <h2 className="text-lg font-semibold text-navy-900">
                                        Login sidik jari
                                    </h2>
                                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-600">
                                        Daftarkan sensor sidik jari di HP atau
                                        laptop ini agar bisa masuk lebih cepat.
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => void activateFingerprint()}
                                disabled={available !== true || loading}
                                className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <i
                                            className="fa-solid fa-spinner fa-spin"
                                            aria-hidden="true"
                                        />
                                        Menunggu sidik jari...
                                    </>
                                ) : (
                                    <>
                                        <FingerprintIcon />
                                        Aktifkan di perangkat ini
                                    </>
                                )}
                            </button>
                        </div>

                        {available === false ? (
                            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                                Perangkat atau browser ini belum mendukung
                                sensor sidik jari. Coba di HP atau laptop yang
                                punya sensor sidik jari, dan buka lewat HTTPS
                                atau localhost.
                            </p>
                        ) : null}

                        {error ? (
                            <div
                                className="mt-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                                role="alert"
                            >
                                <AlertIcon className="mt-0.5 h-5 w-5 shrink-0" />
                                <p>{error}</p>
                            </div>
                        ) : null}

                        {message ? (
                            <div
                                className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                                role="status"
                            >
                                <AlertIcon className="mt-0.5 h-5 w-5 shrink-0" />
                                <p>{message}</p>
                            </div>
                        ) : null}

                        <div className="mt-6 border-t border-slate-100 pt-6">
                            <h3 className="text-sm font-semibold text-navy-900">
                                Perangkat terdaftar
                            </h3>

                            {credentials.length === 0 ? (
                                <div className="mt-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center">
                                    <DeviceIcon className="mx-auto h-6 w-6 text-slate-400" />
                                    <p className="mt-2 text-sm text-slate-600">
                                        Belum ada perangkat sidik jari yang
                                        terdaftar.
                                    </p>
                                </div>
                            ) : (
                                <ul className="mt-3 divide-y divide-slate-100">
                                    {credentials.map((credential) => (
                                        <li
                                            key={credential.id}
                                            className="flex items-center justify-between gap-4 py-3"
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                                                    <DeviceIcon className="h-5 w-5" />
                                                </span>
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-medium text-navy-900">
                                                        {credential.name}
                                                    </p>
                                                    <p className="mt-0.5 text-xs text-slate-500">
                                                        Terakhir dipakai:{' '}
                                                        {formatDeviceDate(
                                                            credential.last_used_at,
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeCredential(credential)
                                                }
                                                disabled={
                                                    removingId === credential.id
                                                }
                                                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                                                aria-label={`Hapus ${credential.name}`}
                                            >
                                                <TrashIcon className="h-5 w-5" />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </motion.section>
                </motion.div>

                <ConfirmModal
                    open={credentialToRemove !== null}
                    title="Hapus perangkat sidik jari?"
                    description={
                        <>
                            Perangkat{' '}
                            <strong className="font-semibold text-navy-900">
                                &ldquo;{credentialToRemove?.name}&rdquo;
                            </strong>{' '}
                            tidak bisa dipakai lagi untuk masuk dengan sidik
                            jari.
                        </>
                    }
                    confirmLabel="Ya, hapus"
                    cancelLabel="Batal"
                    onConfirm={confirmRemoveCredential}
                    onCancel={() => setCredentialToRemove(null)}
                />
            </AppLayout>
        </>
    );
}
