import { useTheme } from '@/hooks/use-theme';

type ThemeToggleProps = {
    className?: string;
};

export default function ThemeToggle({ className }: ThemeToggleProps) {
    const { theme, toggleTheme } = useTheme();
    const label =
        theme === 'dark' ? 'Aktifkan tema terang' : 'Aktifkan tema gelap';

    return (
        <button
            type="button"
            onClick={toggleTheme}
            title={label}
            aria-label={label}
            className={`icon-button flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                className ?? ''
            }`}
        >
            <i
                className={`fa-solid ${
                    theme === 'dark' ? 'fa-sun' : 'fa-moon'
                }`}
                aria-hidden="true"
            />
        </button>
    );
}
