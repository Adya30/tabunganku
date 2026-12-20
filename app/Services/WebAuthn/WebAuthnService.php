<?php

namespace App\Services\WebAuthn;

use App\Models\User;
use App\Models\WebAuthnCredential;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use RuntimeException;
use Throwable;

class WebAuthnService
{
    private const REGISTRATION_SESSION_KEY = 'webauthn.registration';

    private const LOGIN_SESSION_KEY = 'webauthn.login';

    private const CHALLENGE_TTL_SECONDS = 120;

    public function registrationOptions(User $user, Request $request): array
    {
        $challenge = $this->randomChallenge();

        $request->session()->put(self::REGISTRATION_SESSION_KEY, [
            'challenge' => $challenge,
            'user_id' => $user->id,
            'expires_at' => now()->timestamp + self::CHALLENGE_TTL_SECONDS,
        ]);

        $excludeCredentials = $user->webauthnCredentials()
            ->get()
            ->map(fn (WebAuthnCredential $credential): array => [
                'id' => $credential->credential_id,
                'type' => 'public-key',
                'transports' => $credential->transports ?? [],
            ])
            ->values()
            ->all();

        return [
            'publicKey' => [
                'rp' => [
                    'name' => (string) config('webauthn.rp_name'),
                    'id' => $this->rpId($request),
                ],
                'user' => [
                    'id' => $this->encode($user->id),
                    'name' => $user->email,
                    'displayName' => $user->name,
                ],
                'challenge' => $challenge,
                'pubKeyCredParams' => [
                    ['type' => 'public-key', 'alg' => -7],
                    ['type' => 'public-key', 'alg' => -257],
                ],
                'timeout' => (int) config('webauthn.timeout'),
                'attestation' => 'none',
                'authenticatorSelection' => [
                    'authenticatorAttachment' => 'platform',
                    'residentKey' => 'required',
                    'userVerification' => 'required',
                ],
                'excludeCredentials' => $excludeCredentials,
            ],
        ];
    }

    public function authenticationOptions(?string $email, Request $request): array
    {
        $challenge = $this->randomChallenge();
        $email = $email !== null ? mb_strtolower(trim($email)) : null;

        $request->session()->put(self::LOGIN_SESSION_KEY, [
            'challenge' => $challenge,
            'email' => $email,
            'expires_at' => now()->timestamp + self::CHALLENGE_TTL_SECONDS,
        ]);

        $allowCredentials = [];

        if ($email !== null && $email !== '') {
            $user = User::query()->where('email', $email)->first();

            if ($user !== null) {
                $allowCredentials = $user->webauthnCredentials()
                    ->get()
                    ->map(fn (WebAuthnCredential $credential): array => [
                        'id' => $credential->credential_id,
                        'type' => 'public-key',
                        'transports' => $credential->transports ?? [],
                    ])
                    ->values()
                    ->all();
            }
        }

        return [
            'publicKey' => [
                'rpId' => $this->rpId($request),
                'challenge' => $challenge,
                'timeout' => (int) config('webauthn.timeout'),
                'userVerification' => 'required',
                'allowCredentials' => $allowCredentials,
            ],
        ];
    }

    public function verifyRegistration(User $user, array $payload, Request $request): array
    {
        $session = $request->session()->pull(self::REGISTRATION_SESSION_KEY);

        $this->ensureChallengeSession($session, $user->id);

        try {
            $response = $this->responseData($payload);

            $clientDataJson = $this->decode($this->stringValue($response, 'clientDataJSON'));
            $this->verifyClientData($clientDataJson, 'webauthn.create', $session['challenge'], $request);

            $attestationObject = CborDecoder::decode(
                $this->decode($this->stringValue($response, 'attestationObject'))
            );

            if (! is_array($attestationObject) || ! isset($attestationObject['authData']) || ! is_string($attestationObject['authData'])) {
                $this->fail();
            }

            $authData = $attestationObject['authData'];

            if (strlen($authData) < 55) {
                $this->fail();
            }

            [$flags, $signCount] = $this->verifyAuthenticatorData($authData, $this->rpId($request));

            if (($flags & 0x40) === 0) {
                $this->fail('Data kredensial tidak lengkap.');
            }

            $credentialIdLength = unpack('n', substr($authData, 53, 2))[1];

            if ($credentialIdLength < 1 || 55 + $credentialIdLength > strlen($authData)) {
                $this->fail();
            }

            $credentialId = substr($authData, 55, $credentialIdLength);
            $coseKey = CborDecoder::decode(substr($authData, 55 + $credentialIdLength));

            if (! is_array($coseKey)) {
                $this->fail();
            }

            $publicKey = $this->coseKeyToPem($coseKey);
            $encodedCredentialId = $this->encode($credentialId);
            $payloadCredentialId = $this->stringValue($payload, 'id', false);

            if ($payloadCredentialId !== null && ! hash_equals($encodedCredentialId, $payloadCredentialId)) {
                $this->fail();
            }

            if (WebAuthnCredential::query()->where('credential_id', $encodedCredentialId)->exists()) {
                $this->fail('Perangkat ini sudah terdaftar.');
            }

            $transports = array_values(array_filter(
                (array) ($response['transports'] ?? []),
                fn (mixed $transport): bool => is_string($transport)
                    && in_array($transport, ['internal', 'hybrid', 'usb', 'nfc', 'ble'], true),
            ));

            return [
                'credential_id' => $encodedCredentialId,
                'public_key' => $publicKey,
                'sign_count' => $signCount,
                'transports' => $transports !== [] ? $transports : ['internal'],
            ];
        } catch (ValidationException $exception) {
            throw $exception;
        } catch (Throwable $exception) {
            report($exception);

            $this->fail('Pendaftaran sidik jari gagal. Coba lagi.');
        }
    }

    public function verifyAuthentication(array $payload, Request $request): WebAuthnCredential
    {
        $session = $request->session()->pull(self::LOGIN_SESSION_KEY);

        $this->ensureChallengeSession($session);

        try {
            $credentialId = $this->stringValue($payload, 'id');

            $credential = WebAuthnCredential::query()
                ->with('user')
                ->where('credential_id', $credentialId)
                ->first();

            if ($credential === null || $credential->user === null) {
                $this->fail('Sidik jari belum terdaftar di perangkat ini.');
            }

            $sessionEmail = $session['email'] ?? null;

            if (is_string($sessionEmail) && $sessionEmail !== '' && mb_strtolower($credential->user->email) !== $sessionEmail) {
                $this->fail('Sidik jari tidak cocok dengan email tersebut.');
            }

            $response = $this->responseData($payload);
            $clientDataJson = $this->decode($this->stringValue($response, 'clientDataJSON'));

            $this->verifyClientData($clientDataJson, 'webauthn.get', $session['challenge'], $request);

            $authenticatorData = $this->decode($this->stringValue($response, 'authenticatorData'));
            [, $signCount] = $this->verifyAuthenticatorData($authenticatorData, $this->rpId($request));

            $signature = $this->decode($this->stringValue($response, 'signature'));
            $signedData = $authenticatorData.hash('sha256', $clientDataJson, true);

            $verified = openssl_verify($signedData, $signature, $credential->public_key, OPENSSL_ALGO_SHA256);

            if ($verified !== 1) {
                $this->fail();
            }

            $userHandle = $response['userHandle'] ?? null;

            if (is_string($userHandle) && $userHandle !== '') {
                $decodedUserHandle = $this->decode($userHandle);

                if (! hash_equals($credential->user_id, $decodedUserHandle)) {
                    $this->fail();
                }
            }

            if ($credential->sign_count > 0 && $signCount > 0 && $signCount <= $credential->sign_count) {
                $this->fail('Sidik jari ini sudah tidak berlaku. Daftarkan ulang perangkat.');
            }

            $credential->forceFill([
                'sign_count' => max($credential->sign_count, $signCount),
                'last_used_at' => now(),
            ])->save();

            return $credential;
        } catch (ValidationException $exception) {
            throw $exception;
        } catch (Throwable $exception) {
            report($exception);

            $this->fail('Verifikasi sidik jari gagal. Coba lagi.');
        }
    }

    private function ensureChallengeSession(?array $session, ?string $expectedUserId = null): void
    {
        if (! is_array($session) || ! isset($session['challenge'], $session['expires_at'])) {
            $this->fail('Sesi sudah kedaluwarsa. Coba lagi.');
        }

        if (now()->timestamp > (int) $session['expires_at']) {
            $this->fail('Sesi sudah kedaluwarsa. Coba lagi.');
        }

        if ($expectedUserId !== null && ($session['user_id'] ?? null) !== $expectedUserId) {
            $this->fail('Sesi tidak cocok. Coba lagi.');
        }
    }

    private function verifyClientData(string $clientDataJson, string $expectedType, string $expectedChallenge, Request $request): void
    {
        $clientData = json_decode($clientDataJson, true, flags: JSON_THROW_ON_ERROR);

        if (! is_array($clientData)) {
            $this->fail();
        }

        if (($clientData['type'] ?? null) !== $expectedType) {
            $this->fail();
        }

        if (! hash_equals($expectedChallenge, (string) ($clientData['challenge'] ?? ''))) {
            $this->fail();
        }

        $origin = rtrim((string) ($clientData['origin'] ?? ''), '/');

        if (! $this->isAllowedOrigin($origin, $request)) {
            $this->fail('Asal permintaan tidak dikenali.');
        }
    }

    private function verifyAuthenticatorData(string $authenticatorData, string $rpId): array
    {
        if (strlen($authenticatorData) < 37) {
            $this->fail();
        }

        $rpIdHash = substr($authenticatorData, 0, 32);

        if (! hash_equals(hash('sha256', $rpId, true), $rpIdHash)) {
            $this->fail('Domain tidak cocok dengan kredensial.');
        }

        $flags = ord($authenticatorData[32]);

        if (($flags & 0x01) === 0) {
            $this->fail('Kehadiran pengguna tidak terverifikasi.');
        }

        if (($flags & 0x04) === 0) {
            $this->fail('Verifikasi sidik jari tidak selesai.');
        }

        $signCount = unpack('N', substr($authenticatorData, 33, 4))[1];

        return [$flags, $signCount];
    }

    private function isAllowedOrigin(string $origin, Request $request): bool
    {
        $allowedOrigins = array_values(array_filter(
            (array) config('webauthn.allowed_origins', []),
            fn (mixed $value): bool => is_string($value) && $value !== '',
        ));

        if ($allowedOrigins !== []) {
            return in_array($origin, array_map(fn (string $value): string => rtrim($value, '/'), $allowedOrigins), true);
        }

        return hash_equals(rtrim($request->getSchemeAndHttpHost(), '/'), $origin);
    }

    private function responseData(array $payload): array
    {
        $response = $payload['response'] ?? null;

        if (! is_array($response)) {
            $this->fail();
        }

        return $response;
    }

    private function stringValue(array $data, string $key, bool $required = true): ?string
    {
        $value = $data[$key] ?? null;

        if (! is_string($value) || $value === '') {
            if ($required) {
                $this->fail();
            }

            return null;
        }

        return $value;
    }

    private function coseKeyToPem(array $coseKey): string
    {
        $keyType = $coseKey[1] ?? null;
        $algorithm = $coseKey[3] ?? null;

        if ($keyType === 2 && $algorithm === -7) {
            $curve = $coseKey[-1] ?? null;
            $x = $coseKey[-2] ?? null;
            $y = $coseKey[-3] ?? null;

            if ($curve !== 1 || ! is_string($x) || ! is_string($y)) {
                throw new RuntimeException('Unsupported EC credential key.');
            }

            $point = "\x04".str_pad($x, 32, "\x00", STR_PAD_LEFT).str_pad($y, 32, "\x00", STR_PAD_LEFT);
            $der = hex2bin('3059301306072a8648ce3d020106082a8648ce3d030107034200').$point;

            return $this->pemFromDer($der, 'PUBLIC KEY');
        }

        if ($keyType === 3 && $algorithm === -257) {
            $modulus = $coseKey[-1] ?? null;
            $exponent = $coseKey[-2] ?? null;

            if (! is_string($modulus) || ! is_string($exponent)) {
                throw new RuntimeException('Unsupported RSA credential key.');
            }

            $rsaPublicKey = $this->derSequence(
                $this->derInteger($modulus).$this->derInteger($exponent)
            );
            $rsaAlgorithm = hex2bin('300d06092a864886f70d0101010500');
            $subjectPublicKey = "\x03".$this->derLength(strlen($rsaPublicKey) + 1)."\x00".$rsaPublicKey;

            return $this->pemFromDer($this->derSequence($rsaAlgorithm.$subjectPublicKey), 'PUBLIC KEY');
        }

        throw new RuntimeException('Unsupported credential key type.');
    }

    private function pemFromDer(string $der, string $label): string
    {
        return "-----BEGIN {$label}-----\n".chunk_split(base64_encode($der), 64, "\n")."-----END {$label}-----\n";
    }

    private function derSequence(string $content): string
    {
        return "\x30".$this->derLength(strlen($content)).$content;
    }

    private function derInteger(string $bytes): string
    {
        $bytes = ltrim($bytes, "\x00");

        if ($bytes === '') {
            $bytes = "\x00";
        }

        if ((ord($bytes[0]) & 0x80) !== 0) {
            $bytes = "\x00".$bytes;
        }

        return "\x02".$this->derLength(strlen($bytes)).$bytes;
    }

    private function derLength(int $length): string
    {
        if ($length < 0x80) {
            return chr($length);
        }

        $bytes = '';

        while ($length > 0) {
            $bytes = chr($length & 0xFF).$bytes;
            $length >>= 8;
        }

        return chr(0x80 | strlen($bytes)).$bytes;
    }

    private function randomChallenge(): string
    {
        return $this->encode(random_bytes(32));
    }

    private function rpId(Request $request): string
    {
        $configured = config('webauthn.rp_id');

        return is_string($configured) && $configured !== '' ? $configured : $request->getHost();
    }

    private function encode(string $value): string
    {
        return rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
    }

    private function decode(string $value): string
    {
        $remainder = strlen($value) % 4;

        if ($remainder !== 0) {
            $value .= str_repeat('=', 4 - $remainder);
        }

        $decoded = base64_decode(strtr($value, '-_', '+/'), true);

        if ($decoded === false) {
            throw new RuntimeException('Invalid base64url value.');
        }

        return $decoded;
    }

    private function fail(string $message = 'Verifikasi sidik jari gagal. Coba lagi.'): never
    {
        throw ValidationException::withMessages(['fingerprint' => $message]);
    }
}
