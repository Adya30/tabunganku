import { router } from '@inertiajs/react';
import { useEffect } from 'react';
import { getEcho } from '@/lib/echo';

/**
 * Muat ulang data halaman begitu transaksi atau catatan berubah,
 * termasuk perubahan dari perangkat lain.
 */
export function useRealtimeFinance(userId?: string | number | null) {
    useEffect(() => {
        if (userId === undefined || userId === null || userId === '') {
            return;
        }

        const echo = getEcho();

        if (echo === null) {
            return;
        }

        const channelName = `App.Models.User.${userId}`;
        let timer: ReturnType<typeof setTimeout> | null = null;

        const channel = echo.private(channelName);
        channel.listen('.finance.updated', () => {
            if (timer !== null) {
                clearTimeout(timer);
            }

            timer = setTimeout(() => {
                timer = null;
                router.reload();
            }, 250);
        });

        return () => {
            if (timer !== null) {
                clearTimeout(timer);
            }

            echo.leave(channelName);
        };
    }, [userId]);
}
