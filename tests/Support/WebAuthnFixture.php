<?php

namespace Tests\Support;

final class WebAuthnFixture
{
    public readonly string $privateKey;

    private string $coseKey;

    public readonly string $credentialId;

    public function __construct(
        private readonly string $rpId = 'localhost',
        private readonly string $origin = 'http://localhost',
    ) {
        $this->credentialId = 'webauthn-test-credential-'.bin2hex(random_bytes(8));

        $this->privateKey = <<<'PEM'
-----BEGIN PRIVATE KEY-----
MIGHAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBG0wawIBAQQg0Je9aTj50yTB5ejf
rGwJXfqFY3wtLLykbN5ykExjd5mhRANCAARZUamdtNqRWaIGJkcCeSgzfDUyVAuJ
o0UTX+i1qypCo2AyZNo5hD0IJLgHxOPkBpgiqquaQXuGqWPX55JgkcDo
-----END PRIVATE KEY-----
PEM;

        $key = openssl_pkey_get_private($this->privateKey);

        if ($key === false) {
            throw new \RuntimeException('Unable to load EC key for test fixture.');
        }

        $details = openssl_pkey_get_details($key);
        $x = $details['ec']['x'] ?? '';
        $y = $details['ec']['y'] ?? '';
        $this->coseKey = self::encodeCbor([
            1 => 2,
            3 => -7,
            -1 => 1,
            -2 => new CborBytes(str_pad($x, 32, "\x00", STR_PAD_LEFT)),
            -3 => new CborBytes(str_pad($y, 32, "\x00", STR_PAD_LEFT)),
        ]);
    }

    public function registrationPayload(string $challenge, string $userId): array
    {
        $clientDataJson = json_encode([
            'type' => 'webauthn.create',
            'challenge' => $challenge,
            'origin' => $this->origin,
            'crossOrigin' => false,
        ], JSON_THROW_ON_ERROR);

        $authenticatorData = hash('sha256', $this->rpId, true)
            .chr(0x45)
            .pack('N', 0)
            .str_repeat("\x00", 16)
            .pack('n', strlen($this->credentialId))
            .$this->credentialId
            .$this->coseKey;

        $attestationObject = self::encodeCbor([
            'fmt' => 'none',
            'attStmt' => new CborMap([]),
            'authData' => new CborBytes($authenticatorData),
        ]);

        return [
            'id' => self::base64Url($this->credentialId),
            'rawId' => self::base64Url($this->credentialId),
            'type' => 'public-key',
            'response' => [
                'clientDataJSON' => self::base64Url($clientDataJson),
                'attestationObject' => self::base64Url($attestationObject),
                'transports' => ['internal'],
            ],
        ];
    }

    public function authenticationPayload(string $challenge, string $userId, int $signCount = 1): array
    {
        $clientDataJson = json_encode([
            'type' => 'webauthn.get',
            'challenge' => $challenge,
            'origin' => $this->origin,
            'crossOrigin' => false,
        ], JSON_THROW_ON_ERROR);

        $authenticatorData = hash('sha256', $this->rpId, true)
            .chr(0x05)
            .pack('N', $signCount);

        $signature = '';

        if (! openssl_sign($authenticatorData.hash('sha256', $clientDataJson, true), $signature, $this->privateKey, OPENSSL_ALGO_SHA256)) {
            throw new \RuntimeException('Unable to sign WebAuthn assertion.');
        }

        return [
            'id' => self::base64Url($this->credentialId),
            'rawId' => self::base64Url($this->credentialId),
            'type' => 'public-key',
            'response' => [
                'clientDataJSON' => self::base64Url($clientDataJson),
                'authenticatorData' => self::base64Url($authenticatorData),
                'signature' => self::base64Url($signature),
                'userHandle' => self::base64Url($userId),
            ],
        ];
    }

    public static function base64Url(string $value): string
    {
        return rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
    }

    private static function encodeCbor(mixed $value): string
    {
        if ($value instanceof CborBytes) {
            return self::encodeHead(2, strlen($value->value)).$value->value;
        }

        if ($value instanceof CborMap) {
            $encoded = self::encodeHead(5, count($value->entries));

            foreach ($value->entries as $key => $item) {
                $encoded .= self::encodeCbor($key).self::encodeCbor($item);
            }

            return $encoded;
        }

        if (is_int($value)) {
            if ($value >= 0) {
                return self::encodeHead(0, $value);
            }

            return self::encodeHead(1, -1 - $value);
        }

        if (is_string($value)) {
            return self::encodeHead(3, strlen($value)).$value;
        }

        if (is_array($value) && array_is_list($value)) {
            $encoded = self::encodeHead(4, count($value));

            foreach ($value as $item) {
                $encoded .= self::encodeCbor($item);
            }

            return $encoded;
        }

        if (is_array($value)) {
            $encoded = self::encodeHead(5, count($value));

            foreach ($value as $key => $item) {
                $encoded .= self::encodeCbor($key).self::encodeCbor($item);
            }

            return $encoded;
        }

        if ($value === null) {
            return "\xf6";
        }

        throw new \RuntimeException('Unsupported CBOR test value.');
    }

    private static function encodeHead(int $major, int $length): string
    {
        $prefix = $major << 5;

        if ($length < 24) {
            return chr($prefix | $length);
        }

        if ($length < 0x100) {
            return chr($prefix | 24).chr($length);
        }

        if ($length < 0x10000) {
            return chr($prefix | 25).pack('n', $length);
        }

        return chr($prefix | 26).pack('N', $length);
    }
}
