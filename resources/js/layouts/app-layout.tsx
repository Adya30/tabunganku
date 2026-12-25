import { Link, router, usePage } from '@inertiajs/react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import {
    type CSSProperties,
    type PointerEvent as ReactPointerEvent,
    type ReactNode,
    useEffect,
    useState,
} from 'react';
import { destroy as logoutAction } from '@/actions/App/Http/Controllers/Auth/LogoutController';
import { index as activitiesIndex } from '@/actions/App/Http/Controllers/ActivityController';
import { index as calendarIndex } from '@/actions/App/Http/Controllers/CalendarController';
import { index as adminRbacIndex } from '@/actions/App/Http/Controllers/Admin/RbacController';
import { index as adminUsersIndex } from '@/actions/App/Http/Controllers/Admin/UserController';
import { index as profileIndex } from '@/actions/App/Http/Controllers/ProfileController';
import { index as savingsIndex } from '@/actions/App/Http/Controllers/SavingController';
import {
    daily,
    index as transactionsIndex,
    monthly,
    routine,
} from '@/actions/App/Http/Controllers/TransactionController';
import AiChatWidget from '@/components/ai-chat-widget';
import ConfirmModal from '@/components/confirm-modal';
import CookieConsent from '@/components/cookie-consent';
import { LogOutIcon } from '@/components/icons';
import NotificationBell from '@/components/notification-bell';
import ThemeToggle from '@/components/theme-toggle';
import { useRealtimeFinance } from '@/hooks/use-realtime-finance';
import { fadeUp, staggerContainer, staggerItem } from '@/lib/motion';
import { dashboard } from '@/routes';

type AppLayoutProps = {
    title: string;
    children: ReactNode;
};

const COLLAPSED_KEY = 'tabunganku:sidebar-collapsed';
const WIDTH_KEY = 'tabunganku:sidebar-width';
const COLLAPSED_WIDTH = 76;
const MIN_WIDTH = 240;
const MAX_WIDTH = 420;
const DEFAULT_WIDTH = 288;

function readStorage(key: string): string | null {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function writeStorage(key: string, value: string) {
    try {
        localStorage.setItem(key, value);
    } catch {
        return;
    }
}

function initialWidth(): number {
    const stored = Number(readStorage(WIDTH_KEY));

    if (Number.isFinite(stored) && stored >= MIN_WIDTH && stored <= MAX_WIDTH) {
        return stored;
    }

    return DEFAULT_WIDTH;
}

export default function AppLayout({ title, children }: AppLayoutProps) {
    const { auth, notifications } = usePage().props;
    const { url } = usePage();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(
        () => readStorage(COLLAPSED_KEY) === '1',
    );
    const [width, setWidth] = useState(initialWidth);
    const [resizing, setResizing] = useState(false);
    const [logoutOpen, setLogoutOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);
    const pathname = url.split('?')[0];
    const allowedFeatures = new Set<string>(
        (auth.user?.features as string[] | undefined) ?? [],
    );

    useRealtimeFinance(auth.user?.id);

    useEffect(() => {
        writeStorage(COLLAPSED_KEY, collapsed ? '1' : '0');
    }, [collapsed]);

    useEffect(() => {
        writeStorage(WIDTH_KEY, String(width));
    }, [width]);

    useEffect(() => {
        if (!mobileOpen) {
            return;
        }

        function handleKey(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setMobileOpen(false);
            }
        }

        document.addEventListener('keydown', handleKey);

        return () => document.removeEventListener('keydown', handleKey);
    }, [mobileOpen]);

    const menu = [
        {
            label: 'Dashboard',
            href: dashboard.url(),
            icon: 'fa-chart-pie',
            feature: 'dashboard',
        },
        {
            label: 'Pencatatan',
            href: transactionsIndex.url(),
            icon: 'fa-pen-to-square',
            feature: 'transactions',
        },
        {
            label: 'Harian',
            href: daily.url(),
            icon: 'fa-calendar-day',
            feature: 'daily',
        },
        {
            label: 'Bulanan',
            href: monthly.url(),
            icon: 'fa-calendar-days',
            feature: 'monthly',
        },
        {
            label: 'Transaksi Rutin',
            href: routine.url(),
            icon: 'fa-repeat',
            feature: 'routine',
        },
        {
            label: 'Tabungan',
            href: savingsIndex.url(),
            icon: 'fa-piggy-bank',
            feature: 'savings',
        },
        {
            label: 'Kegiatan',
            href: activitiesIndex.url(),
            icon: 'fa-clock',
            feature: 'activities',
        },
        { label: 'Profil', href: profileIndex.url(), icon: 'fa-user-gear' },
        ...(auth.user?.is_admin
            ? [
                  {
                      label: 'Kelola User',
                      href: adminUsersIndex.url(),
                      icon: 'fa-users-gear',
                  },
                  {
                      label: 'Akses Fitur',
                      href: adminRbacIndex.url(),
                      icon: 'fa-key',
                  },
              ]
            : []),
    ].filter(
        (item) =>
            !item.feature ||
            auth.user?.is_admin ||
            allowedFeatures.has(item.feature),
    );

    const initials = (auth.user?.name ?? '')
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('');

    function startResize(event: ReactPointerEvent<HTMLDivElement>) {
        event.preventDefault();

        const startX = event.clientX;
        const startWidth = width;

        setResizing(true);
        document.body.style.userSelect = 'none';
        document.body.style.cursor = 'col-resize';

        function handleMove(moveEvent: PointerEvent) {
            const next = Math.min(
                MAX_WIDTH,
                Math.max(MIN_WIDTH, startWidth + moveEvent.clientX - startX),
            );
            setWidth(next);
        }

        function handleUp() {
            setResizing(false);
            document.body.style.userSelect = '';
            document.body.style.cursor = '';
            window.removeEventListener('pointermove', handleMove);
            window.removeEventListener('pointerup', handleUp);
        }

        window.addEventListener('pointermove', handleMove);
        window.addEventListener('pointerup', handleUp);
    }

    function confirmLogout() {
        setLoggingOut(true);
        router.post(
            logoutAction.url(),
            {},
            {
                onFinish: () => setLoggingOut(false),
            },
        );
    }

    return (
        <MotionConfig reducedMotion="user">
            <div
                className="min-h-screen bg-[#f7faff]"
                style={
                    {
                        '--sidebar-width': `${
                            collapsed ? COLLAPSED_WIDTH : width
                        }px`,
                    } as CSSProperties
                }
            >
                <AnimatePresence>
                    {mobileOpen ? (
                        <motion.div
                            className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
                            onClick={() => setMobileOpen(false)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.18 }}
                            aria-hidden="true"
                        />
                    ) : null}
                </AnimatePresence>

                <aside
                    className={`group fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-brand-100 bg-white lg:w-[var(--sidebar-width)] lg:translate-x-0 ${
                        mobileOpen ? 'translate-x-0' : '-translate-x-full'
                    } ${
                        resizing
                            ? 'transition-none'
                            : 'transition-[width,transform] duration-200'
                    }`}
                >
                    <div
                        className={`flex h-20 shrink-0 items-center justify-between gap-3 border-b border-brand-100 px-5 ${
                            collapsed ? 'lg:justify-center lg:px-2' : ''
                        }`}
                    >
                        <img
                            src="/logo.webp"
                            alt="Tabunganku Invest"
                            className={`brand-logo h-10 w-auto ${
                                collapsed ? 'lg:hidden' : ''
                            }`}
                            width={220}
                            height={110}
                        />
                        {collapsed ? (
                            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-lg text-brand-700 lg:flex">
                                <i
                                    className="fa-solid fa-piggy-bank"
                                    aria-hidden="true"
                                />
                            </span>
                        ) : null}
                        <button
                            type="button"
                            onClick={() => setMobileOpen(false)}
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 lg:hidden"
                            aria-label="Tutup menu"
                        >
                            <i
                                className="fa-solid fa-xmark"
                                aria-hidden="true"
                            />
                        </button>
                    </div>

                    <motion.nav
                        className="no-scrollbar flex-1 space-y-1 overflow-x-hidden overflow-y-auto p-4"
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                    >
                        {menu.map((item) => {
                            const active = pathname === item.href;

                            return (
                                <motion.div
                                    key={item.href}
                                    variants={staggerItem}
                                >
                                    <Link
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        title={
                                            collapsed ? item.label : undefined
                                        }
                                        className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition ${
                                            collapsed
                                                ? 'lg:justify-center lg:px-0'
                                                : ''
                                        } ${
                                            active
                                                ? 'bg-brand-50 text-brand-700'
                                                : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                                        }`}
                                    >
                                        <i
                                            className={`fa-solid ${item.icon} w-4 shrink-0 text-center`}
                                            aria-hidden="true"
                                        />
                                        <span
                                            className={
                                                collapsed
                                                    ? 'lg:hidden'
                                                    : undefined
                                            }
                                        >
                                            {item.label}
                                        </span>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </motion.nav>

                    <div
                        className={`shrink-0 border-t border-brand-100 p-4 ${
                            collapsed ? 'lg:px-2' : ''
                        }`}
                    >
                        <div
                            className={`flex items-center gap-3 ${
                                collapsed ? 'lg:hidden' : ''
                            }`}
                        >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-sm font-semibold text-brand-700">
                                {initials}
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-navy-900">
                                    {auth.user?.name}
                                </p>
                                <p className="truncate text-xs text-slate-500">
                                    {auth.user?.email}
                                </p>
                            </div>
                        </div>
                        {collapsed ? (
                            <span className="mx-auto hidden h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-sm font-semibold text-brand-700 lg:flex">
                                {initials}
                            </span>
                        ) : null}
                        <button
                            type="button"
                            onClick={() => setLogoutOpen(true)}
                            title={collapsed ? 'Keluar' : undefined}
                            className={`mt-3 flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${
                                collapsed
                                    ? 'w-full lg:mx-auto lg:mt-2 lg:w-10 lg:gap-0'
                                    : 'w-full'
                            }`}
                        >
                            <LogOutIcon />
                            <span
                                className={collapsed ? 'lg:hidden' : undefined}
                            >
                                Keluar
                            </span>
                        </button>
                    </div>

                    {!collapsed ? (
                        <div
                            role="separator"
                            aria-orientation="vertical"
                            aria-label="Geser lebar sidebar"
                            onPointerDown={startResize}
                            onDoubleClick={() => setWidth(DEFAULT_WIDTH)}
                            className="absolute inset-y-0 -right-1 hidden w-2 cursor-col-resize touch-none lg:block"
                        >
                            <span
                                className={`absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded-full transition-colors ${
                                    resizing
                                        ? 'bg-brand-500'
                                        : 'bg-transparent group-hover:bg-brand-300'
                                }`}
                            />
                        </div>
                    ) : null}
                </aside>

                <div
                    className={`lg:pl-[var(--sidebar-width)] ${
                        resizing
                            ? 'lg:transition-none'
                            : 'transition-[padding] duration-200'
                    }`}
                >
                    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-brand-100 bg-white px-4 sm:px-6 lg:px-8">
                        <div className="flex min-w-0 items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setMobileOpen(true)}
                                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 lg:hidden"
                                aria-label="Buka menu"
                            >
                                <i
                                    className="fa-solid fa-bars"
                                    aria-hidden="true"
                                />
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    setCollapsed((current) => !current)
                                }
                                className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 lg:flex"
                                aria-label={
                                    collapsed
                                        ? 'Tampilkan sidebar'
                                        : 'Tutup sidebar jadi ikon'
                                }
                                title={
                                    collapsed
                                        ? 'Tampilkan sidebar'
                                        : 'Tutup sidebar jadi ikon'
                                }
                            >
                                <i
                                    className={`fa-solid ${
                                        collapsed
                                            ? 'fa-bars'
                                            : 'fa-bars-staggered'
                                    }`}
                                    aria-hidden="true"
                                />
                            </button>
                            <img
                                src="/logo.webp"
                                alt="Tabunganku Invest"
                                className="brand-logo h-9 w-auto lg:hidden"
                                width={200}
                                height={100}
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <ThemeToggle />
                            <Link
                                href={calendarIndex.url()}
                                title="Kalender"
                                aria-label="Kalender"
                                className={`icon-button flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                                    pathname === calendarIndex.url()
                                        ? 'border-brand-300 text-brand-700'
                                        : ''
                                }`}
                            >
                                <i
                                    className="fa-solid fa-calendar-days"
                                    aria-hidden="true"
                                />
                            </Link>
                            <NotificationBell notifications={notifications} />
                        </div>
                    </header>

                    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                        <motion.div
                            key={pathname}
                            variants={fadeUp}
                            initial="hidden"
                            animate="visible"
                            className="space-y-6"
                        >
                            <h1 className="text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl">
                                {title}
                            </h1>
                            {children}
                        </motion.div>
                    </main>
                </div>

                <AiChatWidget />

                <CookieConsent />

                <ConfirmModal
                    open={logoutOpen}
                    title="Keluar dari akun?"
                    description="Anda perlu masuk lagi untuk melihat dan mencatat keuangan."
                    confirmLabel="Ya, keluar"
                    cancelLabel="Tetap di sini"
                    loading={loggingOut}
                    onConfirm={confirmLogout}
                    onCancel={() => setLogoutOpen(false)}
                />
            </div>
        </MotionConfig>
    );
}
