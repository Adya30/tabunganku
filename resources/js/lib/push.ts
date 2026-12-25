import {
    destroy as destroyPushSubscription,
    store as storePushSubscription,
} from '@/actions/App/Http/Controllers/PushSubscriptionController';

function urlBase64ToUint8Array(value: string): Uint8Array {
    const padding = '='.repeat((4 - (value.length % 4)) % 4);
    const base64 = (value + padding).replace(/-/g, '+').replace(/_/g, '/');
    const raw = window.atob(base64);
    const output = new Uint8Array(raw.length);

    for (let index = 0; index < raw.length; index += 1) {
        output[index] = raw.charCodeAt(index);
    }

    return output;
}

function csrfToken(): string {
    const meta = document.querySelector<HTMLMetaElement>(
        'meta[name="csrf-token"]',
    );

    return meta?.content ?? '';
}

export type PushState = 'unsupported' | 'off' | 'on' | 'blocked';

/**
 * Di iPhone/iPad, Web Push hanya berjalan setelah aplikasi dipasang ke Layar Utama.
 */
export function needsIosInstall(): boolean {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') {
        return false;
    }

    const ios =
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const standalone =
        window.matchMedia?.('(display-mode: standalone)').matches === true ||
        (navigator as Navigator & { standalone?: boolean }).standalone === true;

    return ios && !standalone;
}

function subscriptionMatchesKey(
    subscription: PushSubscription,
    publicKey: string,
): boolean {
    const current = subscription.options?.applicationServerKey;

    if (!current) {
        return true;
    }

    const expected = urlBase64ToUint8Array(publicKey);

    if (current.byteLength !== expected.byteLength) {
        return false;
    }

    const bytes = new Uint8Array(current);

    return bytes.every((byte, index) => byte === expected[index]);
}

export function pushSupported(): boolean {
    return (
        typeof window !== 'undefined' &&
        'serviceWorker' in navigator &&
        'PushManager' in window &&
        'Notification' in window
    );
}

export async function readPushState(): Promise<PushState> {
    if (!pushSupported()) {
        return 'unsupported';
    }

    if (Notification.permission === 'denied') {
        return 'blocked';
    }

    try {
        const registration = await navigator.serviceWorker.getRegistration();

        if (!registration) {
            return 'off';
        }

        const subscription = await registration.pushManager.getSubscription();

        return subscription ? 'on' : 'off';
    } catch {
        return 'off';
    }
}

export async function enablePush(publicKey: string): Promise<PushState> {
    if (!pushSupported()) {
        return 'unsupported';
    }

    const permission = await Notification.requestPermission();

    if (permission !== 'granted') {
        return permission === 'denied' ? 'blocked' : 'off';
    }

    const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/',
    });
    let existing = await registration.pushManager.getSubscription();

    // Langganan lama memakai kunci VAPID lama akan ditolak server push.
    if (existing && !subscriptionMatchesKey(existing, publicKey)) {
        await existing.unsubscribe();
        existing = null;
    }

    const subscription =
        existing ??
        (await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(
                publicKey,
            ) as BufferSource,
        }));

    const json = subscription.toJSON();

    if (!json.endpoint || !json.keys?.['p256dh'] || !json.keys?.['auth']) {
        throw new Error('Data langganan notifikasi tidak lengkap.');
    }

    const response = await fetch(storePushSubscription.url(), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'X-CSRF-TOKEN': csrfToken(),
        },
        body: JSON.stringify({
            endpoint: json.endpoint,
            keys: json.keys,
            contentEncoding: 'aes128gcm',
        }),
    });

    if (!response.ok) {
        if (!existing) {
            await subscription.unsubscribe().catch(() => undefined);
        }

        throw new Error(
            `Server menolak langganan notifikasi (${response.status}).`,
        );
    }

    return 'on';
}

export async function disablePush(): Promise<void> {
    if (!pushSupported()) {
        return;
    }

    const registration = await navigator.serviceWorker.getRegistration();
    const subscription = await registration?.pushManager.getSubscription();

    if (!subscription) {
        return;
    }

    await fetch(destroyPushSubscription.url(), {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'X-CSRF-TOKEN': csrfToken(),
        },
        body: JSON.stringify({ endpoint: subscription.endpoint }),
    });

    await subscription.unsubscribe();
}
