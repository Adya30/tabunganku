import { http } from '@inertiajs/react';

function parseJson(value: unknown): unknown {
    if (typeof value !== 'string') {
        return value;
    }

    try {
        return JSON.parse(value);
    } catch {
        return null;
    }
}

function messageFromPayload(payload: unknown): string | null {
    if (!payload || typeof payload !== 'object') {
        return null;
    }

    const errors = (payload as { errors?: Record<string, string[]> }).errors;

    if (errors) {
        const firstError = Object.values(errors)[0]?.[0];

        if (firstError) {
            return firstError;
        }
    }

    const message = (payload as { message?: unknown }).message;

    return typeof message === 'string' && message !== '' ? message : null;
}

export function errorMessage(error: unknown, fallback: string): string {
    if (typeof error === 'object' && error !== null && 'response' in error) {
        const response = (error as { response?: { data?: unknown } }).response;
        const payload = parseJson(response?.data);
        const message = messageFromPayload(payload);

        if (message) {
            return message;
        }
    }

    if (error instanceof Error && error.message) {
        return error.message;
    }

    return fallback;
}

export async function postJson<TResponse>(
    url: string,
    data: unknown,
): Promise<TResponse> {
    const response = await http.getClient().request({
        method: 'post',
        url,
        data: JSON.stringify(data),
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
    });

    return parseJson(response.data) as TResponse;
}
