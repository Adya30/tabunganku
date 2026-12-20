<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\WebAuthn\WebAuthnService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class WebAuthnLoginController extends Controller
{
    public function __construct(private readonly WebAuthnService $webauthn) {}

    public function options(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['nullable', 'string', 'email', 'max:255'],
        ]);

        return response()->json(
            $this->webauthn->authenticationOptions($validated['email'] ?? null, $request),
        );
    }

    public function authenticate(Request $request): JsonResponse
    {
        $request->validate([
            'id' => ['required', 'string'],
            'rawId' => ['sometimes', 'nullable', 'string'],
            'type' => ['sometimes', 'nullable', 'string'],
            'response' => ['required', 'array'],
            'response.clientDataJSON' => ['required', 'string'],
            'response.authenticatorData' => ['required', 'string'],
            'response.signature' => ['required', 'string'],
            'response.userHandle' => ['sometimes', 'nullable', 'string'],
        ]);

        $credential = $this->webauthn->verifyAuthentication(
            $request->only(['id', 'rawId', 'type', 'response']),
            $request,
        );

        Auth::guard('web')->login($credential->user, true);
        $request->session()->regenerate();

        return response()->json([
            'redirect' => route('dashboard'),
        ]);
    }
}
