import { Head, Link, useForm } from '@inertiajs/react';
import { type FormEvent, useState } from 'react';
import { store as resetPasswordStore } from '@/actions/App/Http/Controllers/Auth/ResetPasswordController';
import AuthLayout from '@/components/auth-layout';
import FormInput from '@/components/form-input';
import {
    ArrowLeftIcon,
    EyeIcon,
    EyeOffIcon,
    LockIcon,
    MailIcon,
} from '@/components/icons';
import { login } from '@/routes';

type ResetPasswordProps = {
    token: string;
    email: string;
};

export default function ResetPassword({ token, email }: ResetPasswordProps) {
    const { data, setData, post, processing, errors } = useForm({
        token,
        email,
        password: '',
        password_confirmation: '',
    });
    const [showPassword, setShowPassword] = useState(false);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        post(resetPasswordStore.url());
    }

    return (
        <>
            <Head title="Reset Password" />
            <AuthLayout
                title="Buat password baru"
                subtitle="Masukkan password baru untuk akun Anda. Gunakan minimal 8 karakter."
            >
                <form onSubmit={submit} className="space-y-4" noValidate>
                    <FormInput
                        id="email"
                        name="email"
                        type="email"
                        label="Email"
                        placeholder="nama@email.com"
                        autoComplete="email"
                        required
                        value={data.email}
                        onChange={(event) =>
                            setData('email', event.target.value)
                        }
                        error={errors.email}
                        icon={<MailIcon className="h-5 w-5" />}
                    />

                    <FormInput
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        label="Password baru"
                        placeholder="Minimal 8 karakter"
                        autoComplete="new-password"
                        autoFocus
                        required
                        value={data.password}
                        onChange={(event) =>
                            setData('password', event.target.value)
                        }
                        error={errors.password}
                        icon={<LockIcon className="h-5 w-5" />}
                        trailing={
                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword((current) => !current)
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
                        id="password_confirmation"
                        name="password_confirmation"
                        type={showPassword ? 'text' : 'password'}
                        label="Konfirmasi password baru"
                        placeholder="Ulangi password baru"
                        autoComplete="new-password"
                        required
                        value={data.password_confirmation}
                        onChange={(event) =>
                            setData('password_confirmation', event.target.value)
                        }
                        icon={<LockIcon className="h-5 w-5" />}
                    />

                    <button
                        type="submit"
                        disabled={processing}
                        className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {processing ? (
                            <>
                                <i
                                    className="fa-solid fa-spinner fa-spin"
                                    aria-hidden="true"
                                />
                                Menyimpan password...
                            </>
                        ) : (
                            'Simpan password baru'
                        )}
                    </button>
                </form>

                <div className="mt-5 text-center">
                    <Link
                        href={login.url()}
                        className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 underline-offset-4 transition hover:text-brand-800 hover:underline"
                    >
                        <ArrowLeftIcon className="h-4 w-4" />
                        Kembali ke halaman masuk
                    </Link>
                </div>
            </AuthLayout>
        </>
    );
}
