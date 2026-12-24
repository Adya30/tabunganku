import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { type FormEvent, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
    authenticate as fingerprintAuthenticate,
    options as fingerprintOptions,
} from '@/actions/App/Http/Controllers/Auth/WebAuthnLoginController';
import { store as loginStore } from '@/actions/App/Http/Controllers/Auth/LoginController';
import AuthLayout from '@/components/auth-layout';
import FormInput from '@/components/form-input';
import { useCooldown } from '@/hooks/use-cooldown';
import {
    AlertIcon,
    EyeIcon,
    EyeOffIcon,
    FingerprintIcon,
    LockIcon,
    MailIcon,
} from '@/components/icons';
import { errorMessage, postJson } from '@/lib/http';
import {
    type CreationOptionsJson,
    fingerprintErrorMessage,
    getPasskeyAssertion,
    isPlatformAuthenticatorAvailable,
    isWebAuthnSupported,
} from '@/lib/webauthn';
import { request as passwordRequest } from '@/routes/password';

type FingerprintOptionsResponse = { publicKey: CreationOptionsJson };
type FingerprintVerifyResponse = { redirect: string };

export default function Login() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [fingerprintAvailable, setFingerprintAvailable] = useState<
        boolean | null
    >(null);
    const [fingerprintLoading, setFingerprintLoading] = useState(false);
    const [fingerprintError, setFingerprintError] = useState<string | null>(
        null,
    );
    const [cookieConsent, setCookieConsent] = useState<string | null>(() => {
        try {
            return localStorage.getItem('tabunganku:cookie-consent');
        } catch {
            return null;
        }
    });
    const cooldown = useCooldown();
    const isThrottled = errors.email?.toLowerCase().includes('terlalu banyak');

    function handleCookieConsent(choice: 'accepted' | 'declined') {
        try {
            localStorage.setItem('tabunganku:cookie-consent', choice);
        } catch {
            // ignore
        }
        setCookieConsent(choice);
    }

    useEffect(() => {
        let active = true;

        if (!isWebAuthnSupported()) {
            setFingerprintAvailable(false);

            return;
        }

        void isPlatformAuthenticatorAvailable().then((available) => {
            if (active) {
                setFingerprintAvailable(available);
            }
        });

        return () => {
            active = false;
        };
    }, []);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        post(loginStore.url(), {
            onError: (formErrors) => {
                if (
                    formErrors.email?.toLowerCase().includes('terlalu banyak')
                ) {
                    cooldown.start(30);
                }
            },
            onFinish: () => reset('password'),
        });
    }

    async function loginWithFingerprint() {
        setFingerprintError(null);
        setFingerprintLoading(true);

        try {
            const options = await postJson<FingerprintOptionsResponse>(
                fingerprintOptions.url(),
                { email: data.email },
            );
            const assertion = await getPasskeyAssertion(options.publicKey);
            const result = await postJson<FingerprintVerifyResponse>(
                fingerprintAuthenticate.url(),
                assertion,
            );

            router.visit(result.redirect);
        } catch (error) {
            if (error instanceof DOMException) {
                const message = fingerprintErrorMessage(error);

                if (message) {
                    setFingerprintError(message);
                }

                return;
            }

            const rawMessage = errorMessage(
                error,
                'Verifikasi sidik jari gagal. Coba lagi.',
            );

            if (rawMessage.toLowerCase().includes('terlalu banyak')) {
                cooldown.start(30);

                return;
            }

            setFingerprintError(
                fingerprintErrorMessage(new Error(rawMessage)) ?? rawMessage,
            );
        } finally {
            setFingerprintLoading(false);
        }
    }

    return (
        <>
            <Head title="Masuk" />
            <AuthLayout
                title="Selamat datang"
                subtitle="Masuk ke akun Tabunganku Invest untuk melanjutkan."
            >
                {flash?.status ? (
                    <div
                        className="mb-4 flex items-start gap-3 rounded-xl border border-brand-200 bg-brand-50 px-4 py-2.5 text-sm text-brand-800"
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
                        error={isThrottled ? undefined : errors.email}
                        icon={<MailIcon className="h-5 w-5" />}
                    />

                    <FormInput
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        label="Password"
                        placeholder="Masukkan password"
                        autoComplete="current-password"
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

                    <div className="flex items-center justify-between gap-4">
                        <label
                            htmlFor="remember"
                            className="flex cursor-pointer items-center gap-2 text-sm text-slate-600"
                        >
                            <input
                                id="remember"
                                name="remember"
                                type="checkbox"
                                checked={data.remember}
                                onChange={(event) =>
                                    setData('remember', event.target.checked)
                                }
                                className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-brand-600"
                            />
                            Ingat saya
                        </label>
                        <Link
                            href={passwordRequest.url()}
                            className="text-sm font-medium text-brand-700 underline-offset-4 transition hover:text-brand-800 hover:underline"
                        >
                            Lupa password?
                        </Link>
                    </div>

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
                                Memeriksa akun...
                            </>
                        ) : (
                            'Masuk'
                        )}
                    </button>
                </form>

                <div className="my-4 flex items-center gap-3 text-[11px] font-medium tracking-wide text-slate-400 uppercase">
                    <span className="h-px flex-1 bg-slate-200" />
                    atau
                    <span className="h-px flex-1 bg-slate-200" />
                </div>

                {fingerprintError ? (
                    <div
                        className="mb-3 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700"
                        role="alert"
                    >
                        <AlertIcon className="mt-0.5 h-5 w-5 shrink-0" />
                        <p>{fingerprintError}</p>
                    </div>
                ) : null}

                <button
                    type="button"
                    onClick={() => void loginWithFingerprint()}
                    disabled={
                        fingerprintAvailable !== true ||
                        fingerprintLoading ||
                        cooldown.active
                    }
                    className="flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-brand-200 bg-brand-50 px-4 text-sm font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-400"
                >
                    {fingerprintLoading ? (
                        <>
                            <i
                                className="fa-solid fa-spinner fa-spin"
                                aria-hidden="true"
                            />
                            Menunggu sidik jari...
                        </>
                    ) : (
                        <>
                            <FingerprintIcon className="h-5 w-5" />
                            Masuk dengan sidik jari
                        </>
                    )}
                </button>
            </AuthLayout>

            {cookieConsent === null && typeof document !== 'undefined'
                ? createPortal(
                      <div
                          role="region"
                          aria-label="Persetujuan cookie"
                          className="pointer-events-auto fixed inset-x-0 bottom-0 z-[9999] px-3 sm:px-6"
                          style={{
                              paddingBottom:
                                  'max(0.75rem, env(safe-area-inset-bottom))',
                          }}
                      >
                          <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-xl bg-brand-500 px-4 py-4 text-white shadow-lg shadow-black/20 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                              <div className="flex items-center gap-3">
                                  <span
                                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-lg text-black"
                                      style={{ backgroundColor: '#ffffff' }}
                                      aria-hidden="true"
                                  >
                                      <i className="fa-solid fa-cookie-bite" />
                                  </span>
                                  <p className="text-sm font-medium text-white">
                                      Situs ini menggunakan cookies untuk
                                      menjaga sesi dan preferensi Anda.
                                  </p>
                              </div>
                              <div className="flex shrink-0 gap-2">
                                  <button
                                      type="button"
                                      onClick={() =>
                                          handleCookieConsent('accepted')
                                      }
                                      className="pointer-events-auto flex h-10 cursor-pointer touch-manipulation items-center justify-center rounded-lg px-5 text-sm font-bold text-[#155bc4] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                      style={{ backgroundColor: '#ffffff' }}
                                  >
                                      Terima
                                  </button>
                                  <button
                                      type="button"
                                      onClick={() =>
                                          handleCookieConsent('declined')
                                      }
                                      className="pointer-events-auto flex h-10 cursor-pointer touch-manipulation items-center justify-center rounded-lg bg-black/30 px-5 text-sm font-bold text-white transition hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                  >
                                      Tolak
                                  </button>
                              </div>
                          </div>
                      </div>,
                      document.body,
                  )
                : null}
        </>
    );
}
