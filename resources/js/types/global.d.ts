import type { Auth } from '@/types/auth';
import type { AppNotification } from '@/types/finance';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            flash: {
                status: string | null;
            };
            notifications: AppNotification[];
            push: {
                publicKey: string | null;
            };
            turnstile: {
                siteKey: string | null;
            };
            [key: string]: unknown;
        };
    }
}
