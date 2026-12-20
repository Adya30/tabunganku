<?php

namespace App\Services\WebAuthn;

use RuntimeException;

final class CborDecoder
{
    private int $offset = 0;

    private function __construct(private readonly string $data) {}

    public static function decode(string $data): mixed
    {
        return (new self($data))->decodeItem();
    }

    private function decodeItem(): mixed
    {
        if ($this->offset >= strlen($this->data)) {
            throw new RuntimeException('Unexpected end of CBOR data.');
        }

        $initial = ord($this->data[$this->offset++]);
        $major = $initial >> 5;
        $additional = $initial & 0x1F;

        if ($major === 7) {
            return $this->decodeSimpleOrFloat($additional);
        }

        $value = $this->readLength($additional);

        return match ($major) {
            0 => $value,
            1 => -1 - $value,
            2 => $this->readBytes($value),
            3 => $this->readBytes($value),
            4 => $this->readArray($value),
            5 => $this->readMap($value),
            6 => $this->decodeItem(),
            default => throw new RuntimeException('Unsupported CBOR major type.'),
        };
    }

    private function decodeSimpleOrFloat(int $additional): mixed
    {
        return match ($additional) {
            20 => false,
            21 => true,
            22, 23 => null,
            25 => $this->decodeFloat16($this->readBytes(2)),
            26 => unpack('G', $this->readBytes(4))[1],
            27 => unpack('E', $this->readBytes(8))[1],
            default => throw new RuntimeException('Unsupported CBOR simple value.'),
        };
    }

    private function decodeFloat16(string $bytes): float
    {
        $half = unpack('n', $bytes)[1];
        $sign = ($half & 0x8000) !== 0 ? -1 : 1;
        $exponent = ($half >> 10) & 0x1F;
        $mantissa = $half & 0x3FF;

        if ($exponent === 0) {
            return $sign * $mantissa * 2 ** -24;
        }

        if ($exponent === 31) {
            return $mantissa === 0 ? $sign * INF : NAN;
        }

        return $sign * ($mantissa + 1024) * 2 ** ($exponent - 25);
    }

    private function readLength(int $additional): int
    {
        if ($additional < 24) {
            return $additional;
        }

        return match ($additional) {
            24 => ord($this->readBytes(1)),
            25 => unpack('n', $this->readBytes(2))[1],
            26 => unpack('N', $this->readBytes(4))[1],
            27 => unpack('J', $this->readBytes(8))[1],
            default => throw new RuntimeException('Unsupported CBOR length encoding.'),
        };
    }

    private function readBytes(int $length): string
    {
        if ($length < 0 || $this->offset + $length > strlen($this->data)) {
            throw new RuntimeException('CBOR value exceeds available data.');
        }

        $value = substr($this->data, $this->offset, $length);
        $this->offset += $length;

        return $value;
    }

    private function readArray(int $length): array
    {
        $items = [];

        for ($i = 0; $i < $length; $i++) {
            $items[] = $this->decodeItem();
        }

        return $items;
    }

    private function readMap(int $length): array
    {
        $map = [];

        for ($i = 0; $i < $length; $i++) {
            $key = $this->decodeItem();
            $value = $this->decodeItem();

            if (! is_int($key) && ! is_string($key)) {
                throw new RuntimeException('Unsupported CBOR map key.');
            }

            $map[$key] = $value;
        }

        return $map;
    }
}
