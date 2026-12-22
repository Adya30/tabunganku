<?php

namespace App\Http\Controllers;

use App\Services\AiFinancialAdvisor;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use RuntimeException;

class AiChatController extends Controller
{
    public function __construct(private readonly AiFinancialAdvisor $advisor) {}

    public function __invoke(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'messages' => ['required', 'array', 'min:1', 'max:20'],
            'messages.*.role' => ['required', Rule::in(['user', 'assistant'])],
            'messages.*.content' => ['required', 'string', 'min:1', 'max:2000'],
        ], [
            'messages.required' => 'Tulis pertanyaan dulu.',
            'messages.max' => 'Riwayat chat terlalu panjang. Mulai percakapan baru.',
            'messages.*.content.max' => 'Pertanyaan terlalu panjang (maksimal 2000 karakter).',
            'messages.*.role.in' => 'Format chat tidak valid.',
        ]);

        try {
            $payload = $this->advisor->reply($request->user(), $validated['messages']);
        } catch (RuntimeException $exception) {
            return response()->json(['message' => $exception->getMessage()], 503);
        }

        return response()->json($payload);
    }
}
