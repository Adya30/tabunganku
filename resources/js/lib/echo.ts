import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

type PusherEcho = Echo<'pusher'>;

declare global {
    interface Window {
        Pusher?: typeof Pusher;
    }
}

const key = (import.meta.env.VITE_PUSHER_APP_KEY ?? '') as string;
const cluster = (import.meta.env.VITE_PUSHER_APP_CLUSTER ?? 'ap1') as string;

let instance: PusherEcho | null = null;

/**
 * Kembalikan null jika kunci Pusher belum diisi, supaya aplikasi tetap jalan.
 */
export function getEcho(): PusherEcho | null {
    if (key === '') {
        return null;
    }

    if (instance === null) {
        window.Pusher = Pusher;
        instance = new Echo({
            broadcaster: 'pusher',
            key,
            cluster,
            forceTLS: true,
        });
    }

    return instance;
}
