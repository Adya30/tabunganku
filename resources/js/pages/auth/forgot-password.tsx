import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { type FormEvent } from 'react';
import { store as forgotPasswordStore } from '@/actions/App/Http/Controllers/Auth/ForgotPasswordController';
import AuthLayout from '@/components/auth-layout';
import FormInput from '@/components/form-input';
import { AlertIcon, ArrowLeftIcon, MailIcon } from '@/components/icons';
import { useCooldown } from '@/hooks/use-cooldown';
import { login } from '@/routes';

export default function ForgotPassword() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });
    const cooldown = useCooldown();

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        post(forgotPasswordStore.url(), {
            onError: (formErrors) => {
                if (
                    formErrors.email?.toLowerCase().includes('terlalu banyak')
                ) {
                    cooldown.start(60);
                }
            },
        });
    }

    return (
        <>
            <Head title="Lupa Password" />
            <AuthLayout
                title="Lupa password?"
                subtitle="Masukkan email akun Anda. Kami akan mengirim link untuk membuat password baru."
            >
                {flash?.status ? (
                    <div
                        className="mb-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800"
                        role="status"
                    >
                        <AlertIcon className="mt-0.5 h-5 w-5 shrink-0" />
                        <p>{flash.status}</p>
                    </div>
                ) : null}

                <form onSubmit={submit} className="space-y-4" noValidate>
                    <FormInput
                        id="email"
                        name="email"
                        type="email"
                        label="Email"
                        placeholder="nama@email.com"
                        autoComplete="email"
                        autoFocus
                        required
                        value={data.email}
                        onChange={(event) =>
                            setData('email', event.target.value)
                        }
                        error={errors.email}
                        icon={<MailIcon className="h-5 w-5" />}
                        hint="Link reset password berlaku selama 60 menit."
                    />

                    <button
                        type="submit"
                        disabled={processing || cooldown.active}
                        className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {cooldown.active ? (
                            `Coba lagi dalam ${cooldown.seconds} detik`
                        ) : processing ? (
                            <>
                                <i
                                    className="fa-solid fa-spinner fa-spin"
                                    aria-hidden="true"
                                />
                                Mengirim link...
                            </>
                        ) : (
                            'Kirim link reset'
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
