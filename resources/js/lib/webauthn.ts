export type CredentialDescriptorJson = {
    id: string;
    type?: PublicKeyCredentialType;
    transports?: string[];
};

export type CreationOptionsJson = {
    rp: { name: string; id: string };
    user: { id: string; name: string; displayName: string };
    challenge: string;
    pubKeyCredParams: { type: 'public-key'; alg: number }[];
    timeout?: number;
    attestation?: AttestationConveyancePreference;
    authenticatorSelection?: {
        authenticatorAttachment?: AuthenticatorAttachment;
        residentKey?: ResidentKeyRequirement;
        requireResidentKey?: boolean;
        userVerification?: UserVerificationRequirement;
    };
    excludeCredentials?: CredentialDescriptorJson[];
};

export type RequestOptionsJson = {
    rpId?: string;
    challenge: string;
    timeout?: number;
    userVerification?: UserVerificationRequirement;
    allowCredentials?: CredentialDescriptorJson[];
};

export type RegistrationPayload = {
    id: string;
    rawId: string;
    type: string;
    response: {
        clientDataJSON: string;
        attestationObject: string;
        transports: string[];
    };
};

export type AuthenticationPayload = {
    id: string;
    rawId: string;
    type: string;
    response: {
        clientDataJSON: string;
        authenticatorData: string;
        signature: string;
        userHandle: string | null;
    };
};

export function isWebAuthnSupported(): boolean {
    return (
        typeof window !== 'undefined' &&
        typeof window.PublicKeyCredential !== 'undefined' &&
        typeof navigator.credentials !== 'undefined'
    );
}

export async function isPlatformAuthenticatorAvailable(): Promise<boolean> {
    if (
        !isWebAuthnSupported() ||
        typeof PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !==
            'function'
    ) {
        return false;
    }

    try {
        return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    } catch {
        return false;
    }
}

function toBuffer(value: string): ArrayBuffer {
    const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(
        base64.length + ((4 - (base64.length % 4)) % 4),
        '=',
    );
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);

    for (let index = 0; index < binary.length; index++) {
        bytes[index] = binary.charCodeAt(index);
    }

    return bytes.buffer as ArrayBuffer;
}

function fromBuffer(buffer: ArrayBuffer): string {
    const bytes = new Uint8Array(buffer);
    let binary = '';

    for (const byte of bytes) {
        binary += String.fromCharCode(byte);
    }

    return btoa(binary)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
}

function toDescriptors(
    descriptors: CredentialDescriptorJson[] | undefined,
): PublicKeyCredentialDescriptor[] {
    return (descriptors ?? []).map((descriptor) => ({
        id: toBuffer(descriptor.id),
        type: descriptor.type ?? 'public-key',
        ...(descriptor.transports
            ? { transports: descriptor.transports as AuthenticatorTransport[] }
            : {}),
    }));
}

export async function createPasskey(
    options: CreationOptionsJson,
): Promise<RegistrationPayload> {
    const publicKey: PublicKeyCredentialCreationOptions = {
        rp: options.rp,
        user: {
            id: toBuffer(options.user.id),
            name: options.user.name,
            displayName: options.user.displayName,
        },
        challenge: toBuffer(options.challenge),
        pubKeyCredParams: options.pubKeyCredParams,
        timeout: options.timeout,
        attestation: options.attestation ?? 'none',
        authenticatorSelection: options.authenticatorSelection,
        excludeCredentials: toDescriptors(options.excludeCredentials),
    };

    const credential = (await navigator.credentials.create({
        publicKey,
    })) as PublicKeyCredential | null;

    if (!credential) {
        throw new Error('Perangkat tidak mengembalikan data sidik jari.');
    }

    const response = credential.response as AuthenticatorAttestationResponse;
    const transports =
        typeof response.getTransports === 'function'
            ? response.getTransports()
            : [];

    return {
        id: credential.id,
        rawId: fromBuffer(credential.rawId),
        type: credential.type,
        response: {
            clientDataJSON: fromBuffer(response.clientDataJSON),
            attestationObject: fromBuffer(response.attestationObject),
            transports,
        },
    };
}

export async function getPasskeyAssertion(
    options: RequestOptionsJson,
): Promise<AuthenticationPayload> {
    const publicKey: PublicKeyCredentialRequestOptions = {
        rpId: options.rpId,
        challenge: toBuffer(options.challenge),
        timeout: options.timeout,
        userVerification: options.userVerification ?? 'required',
        allowCredentials: toDescriptors(options.allowCredentials),
    };

    const credential = (await navigator.credentials.get({
        publicKey,
    })) as PublicKeyCredential | null;

    if (!credential) {
        throw new Error('Perangkat tidak mengembalikan data sidik jari.');
    }

    const response = credential.response as AuthenticatorAssertionResponse;

    return {
        id: credential.id,
        rawId: fromBuffer(credential.rawId),
        type: credential.type,
        response: {
            clientDataJSON: fromBuffer(response.clientDataJSON),
            authenticatorData: fromBuffer(response.authenticatorData),
            signature: fromBuffer(response.signature),
            userHandle: response.userHandle
                ? fromBuffer(response.userHandle)
                : null,
        },
    };
}

export function fingerprintErrorMessage(error: unknown): string | null {
    if (error instanceof Error) {
        switch (error.name) {
            case 'NotAllowedError':
            case 'AbortError':
                return null;
            case 'SecurityError':
                return 'Sidik jari hanya bisa dipakai di koneksi aman (HTTPS atau localhost).';
            case 'InvalidStateError':
                return 'Perangkat ini sudah terdaftar. Gunakan perangkat lain atau hapus pendaftaran lama.';
            case 'NotSupportedError':
                return 'Perangkat ini tidak mendukung login sidik jari.';
            case 'ConstraintError':
                return 'Sensor sidik jari di perangkat ini tidak tersedia.';
            default:
                if (error.message) {
                    return error.message;
                }
        }
    }

    return 'Verifikasi sidik jari gagal. Coba lagi.';
}
