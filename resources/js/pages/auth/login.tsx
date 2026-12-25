import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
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

declare global {
    interface Window {
        turnstile?: {
            render: (
                container: HTMLElement,
                options: Record<string, unknown>,
            ) => string;
            reset: (widgetId?: string) => void;
            remove: (widgetId: string) => void;
        };
    }
}

export default function Login() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
        'cf-turnstile-response': '',
    });

    const { turnstile } = usePage().props;
    const turnstileSiteKey = turnstile?.siteKey ?? null;
    const widgetRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | null>(null);
    const [turnstileReady, setTurnstileReady] = useState(false);

    useEffect(() => {
        if (!turnstileSiteKey) {
            return;
        }

        if (window.turnstile) {
            setTurnstileReady(true);

            return;
        }

        const existing = document.querySelector<HTMLScriptElement>(
            'script[data-turnstile-loader="1"]',
        );

        if (existing) {
            existing.addEventListener('load', () => setTurnstileReady(true));

            return;
        }

        const script = document.createElement('script');
        script.src =
            'https://challenges.cloudflare.com/turnstile/v0/api.js';
        script.async = true;
        script.defer = true;
        script.dataset.turnstileLoader = '1';
        script.onload = () => setTurnstileReady(true);
        document.head.appendChild(script);
    }, [turnstileSiteKey]);

    useEffect(() => {
        if (!turnstileReady || !turnstileSiteKey || !widgetRef.current) {
            return;
        }

        if (widgetIdRef.current) {
            return;
        }

        widgetIdRef.current = window.turnstile?.render(widgetRef.current, {
            sitekey: turnstileSiteKey,
            callback: (token: string) =>
                setData('cf-turnstile-response', token),
            'expired-callback': () =>
                setData('cf-turnstile-response', ''),
            'error-callback': () =>
                setData('cf-turnstile-response', ''),
        }) ?? null;
    }, [turnstileReady, turnstileSiteKey]);

    const [showPassword, setShowPassword] = useState(false);
    const [fingerprintAvailable, setFingerprintAvailable] = useState<
        boolean | null
    >(null);
    const [fingerprintLoading, setFingerprintLoading] = useState(false);
    const [fingerprintError, setFingerprintError] = useState<string | null>(
        null,
    );
    const cooldown = useCooldown();
    const isThrottled = errors.email?.toLowerCase().includes('terlalu banyak');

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
            onFinish: () => {
                reset('password');
                if (window.turnstile && widgetIdRef.current) {
                    window.turnstile.reset(widgetIdRef.current);
                }
                setData('cf-turnstile-response', '');
            },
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

                    {turnstileSiteKey ? (
                        <div className="space-y-1">
                            <div className="flex justify-center">
                                <div ref={widgetRef} />
                            </div>
                            {errors['cf-turnstile-response'] ? (
                                <p className="text-sm text-red-600">
                                    {errors['cf-turnstile-response']}
                                </p>
                            ) : null}
                        </div>
                    ) : null}

                    <button
                        type="submit"
                        disabled={
                            processing ||
                            cooldown.active ||
                            (Boolean(turnstileSiteKey) &&
                                !data['cf-turnstile-response'])
                        }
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
        </>
    );
}
