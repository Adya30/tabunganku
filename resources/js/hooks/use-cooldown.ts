import { useCallback, useEffect, useState } from 'react';

export function useCooldown() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        if (seconds <= 0) {
            return;
        }

        const timer = window.setTimeout(() => {
            setSeconds((current) => Math.max(0, current - 1));
        }, 1000);

        return () => window.clearTimeout(timer);
    }, [seconds]);

    const start = useCallback((value = 60) => {
        setSeconds(value);
    }, []);

    return { seconds, active: seconds > 0, start };
}
