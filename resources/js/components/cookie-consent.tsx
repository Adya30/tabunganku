import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const COOKIE_NAME = 'tabunganku_cookie_consent';
const STORAGE_KEY = 'tabunganku:cookie-consent';
const MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

type ConsentChoice = 'accepted' | 'declined';

function readStoredConsent(): ConsentChoice | null {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);

        if (stored === 'accepted' || stored === 'declined') {
            return stored;
        }
    } catch {
        // localStorage bisa diblokir browser; lanjut cek cookie.
    }

    const match = document.cookie
        .split('; ')
        .find((item) => item.startsWith(`${COOKIE_NAME}=`));

    if (!match) {
        return null;
    }

    const value = decodeURIComponent(match.slice(COOKIE_NAME.length + 1));

    return value === 'accepted' || value === 'declined' ? value : null;
}

function saveConsent(choice: ConsentChoice) {
    try {
        localStorage.setItem(STORAGE_KEY, choice);
    } catch {
        // Abaikan; cookie tetap menyimpan pilihan.
    }

    const secure = window.location.protocol === 'https:' ? '; Secure' : '';

    document.cookie = `${COOKIE_NAME}=${choice}; path=/; max-age=${MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
}

export default function CookieConsent() {
    const [consent, setConsent] = useState<ConsentChoice | null>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        setConsent(readStoredConsent());
        setReady(true);
    }, []);

    function handleChoice(choice: ConsentChoice) {
        saveConsent(choice);
        setConsent(choice);
    }

    if (!ready || consent !== null || typeof document === 'undefined') {
        return null;
    }

    return createPortal(
        <div
            role="region"
            aria-label="Persetujuan cookie"
            className="pointer-events-auto fixed inset-x-0 bottom-0 z-[9999] px-3 sm:px-6"
            style={{
                paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))',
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
                        Situs ini menggunakan cookies untuk menjaga sesi dan
                        preferensi Anda.
                    </p>
                </div>
                <div className="flex shrink-0 gap-2">
                    <button
                        type="button"
                        onClick={() => handleChoice('accepted')}
                        className="pointer-events-auto flex h-10 cursor-pointer touch-manipulation items-center justify-center rounded-lg px-5 text-sm font-bold text-[#155bc4] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        style={{ backgroundColor: '#ffffff' }}
                    >
                        Terima
                    </button>
                    <button
                        type="button"
                        onClick={() => handleChoice('declined')}
                        className="pointer-events-auto flex h-10 cursor-pointer touch-manipulation items-center justify-center rounded-lg bg-black/30 px-5 text-sm font-bold text-white transition hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        Tolak
                    </button>
                </div>
            </div>
        </div>,
        document.body,
    );
}
