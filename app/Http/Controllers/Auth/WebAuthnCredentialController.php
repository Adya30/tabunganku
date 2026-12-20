<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\WebAuthnCredential;
use App\Services\WebAuthn\WebAuthnService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class WebAuthnCredentialController extends Controller
{
    public function __construct(private readonly WebAuthnService $webauthn) {}

    public function options(Request $request): JsonResponse
    {
        return response()->json(
            $this->webauthn->registrationOptions($request->user(), $request),
        );
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'id' => ['required', 'string'],
            'rawId' => ['sometimes', 'nullable', 'string'],
            'type' => ['sometimes', 'nullable', 'string'],
            'response' => ['required', 'array'],
            'response.clientDataJSON' => ['required', 'string'],
            'response.attestationObject' => ['required', 'string'],
            'response.transports' => ['sometimes', 'nullable', 'array'],
            'response.transports.*' => ['string'],
        ]);

        $data = $this->webauthn->verifyRegistration(
            $request->user(),
            $request->only(['id', 'rawId', 'type', 'response']),
            $request,
        );

        $request->user()->webauthnCredentials()->create([
            ...$data,
            'name' => $this->deviceName($request->userAgent()),
        ]);

        return response()->json([
            'message' => 'Sidik jari berhasil diaktifkan di perangkat ini.',
        ]);
    }

    public function destroy(Request $request, WebAuthnCredential $credential): Response
    {
        abort_unless($credential->user_id === $request->user()->getKey(), 403);

        $credential->delete();

        return response()->noContent();
    }

    private function deviceName(?string $userAgent): string
    {
        return match (true) {
            $userAgent !== null && str_contains($userAgent, 'iPhone') => 'iPhone',
            $userAgent !== null && str_contains($userAgent, 'iPad') => 'iPad',
            $userAgent !== null && str_contains($userAgent, 'Android') => 'HP Android',
            $userAgent !== null && str_contains($userAgent, 'Windows') => 'Laptop Windows',
            $userAgent !== null && str_contains($userAgent, 'Macintosh') => 'Mac',
            $userAgent !== null && str_contains($userAgent, 'Linux') => 'Perangkat Linux',
            default => 'Perangkat sidik jari',
        };
    }
}
