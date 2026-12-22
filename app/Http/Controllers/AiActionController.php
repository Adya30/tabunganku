<?php

namespace App\Http\Controllers;

use App\Services\AiActionRunner;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class AiActionController extends Controller
{
    public function __construct(private readonly AiActionRunner $runner) {}

    public function __invoke(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'actions' => ['required', 'array', 'min:1', 'max:5'],
        ], [
            'actions.required' => 'Tidak ada data yang disimpan.',
            'actions.array' => 'Format data tidak valid.',
            'actions.min' => 'Tidak ada data yang disimpan.',
            'actions.max' => 'Maksimal 5 data sekali simpan.',
        ]);

        try {
            $saved = $this->runner->save($request->user(), $validated['actions']);
        } catch (ValidationException $exception) {
            return response()->json([
                'message' => collect($exception->errors())->flatten()->first(),
                'errors' => $exception->errors(),
            ], 422);
        }

        return response()->json([
            'message' => 'Tersimpan: '.implode('; ', $saved).'.',
            'saved' => $saved,
        ]);
    }
}
