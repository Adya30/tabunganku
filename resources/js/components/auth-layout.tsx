import type { ReactNode } from 'react';
import CookieConsent from '@/components/cookie-consent';
import ThemeToggle from '@/components/theme-toggle';

type AuthLayoutProps = {
    title: string;
    subtitle: string;
    children: ReactNode;
};

export default function AuthLayout({
    title,
    subtitle,
    children,
}: AuthLayoutProps) {
    return (
        <div className="h-dvh max-h-dvh overflow-hidden bg-white lg:grid lg:grid-cols-[1fr_1fr]">
            <aside className="relative hidden h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-700 to-brand-600 p-10 text-white lg:flex xl:p-14">
                <div
                    className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-2xl"
                    aria-hidden="true"
                />

                <div className="animate-auth-fade-up relative z-10 flex items-center gap-3">
                    <div className="keep-white rounded-xl bg-white p-2 shadow-md shadow-brand-900/20">
                        <img
                            src="/logo.webp"
                            alt="Tabunganku Invest"
                            className="h-12 w-auto xl:h-14"
                            width={320}
                            height={160}
                        />
                    </div>
                </div>

                <div className="animate-auth-fade-up-delayed relative z-10 max-w-md">
                    <p className="text-xs font-semibold tracking-[0.2em] text-brand-100 uppercase">
                        Tabunganku Invest
                    </p>
                    <h1 className="mt-3 text-3xl leading-tight font-semibold xl:text-4xl">
                        Tabungan tumbuh, akses tetap aman.
                    </h1>
                    <p className="mt-3 text-[15px] leading-relaxed text-brand-100/90">
                        Ayo catat pemasukan dan pengeluaran untuk investasi
                        lebih awal
                    </p>
                </div>

                <p className="relative z-10 text-xs text-brand-100/70">
                    © {new Date().getFullYear()} Tabunganku Invest
                </p>
            </aside>

            <main className="relative flex h-full items-center justify-center overflow-hidden bg-[#f7faff] px-4 py-4 sm:px-6 lg:px-10">
                <div className="absolute top-4 right-4 z-20">
                    <ThemeToggle />
                </div>
                <div className="animate-auth-fade-up-delayed w-full max-w-[400px]">
                    <div className="mb-4 flex justify-center lg:hidden">
                        <img
                            src="/logo.webp"
                            alt="Tabunganku Invest"
                            className="brand-logo h-10 w-auto"
                            width={320}
                            height={160}
                        />
                    </div>

                    <header className="mb-6">
                        <h1 className="text-2xl font-semibold tracking-tight text-navy-900">
                            {title}
                        </h1>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                            {subtitle}
                        </p>
                    </header>
                    {children}
                </div>
            </main>
            <CookieConsent />
        </div>
    );
}
