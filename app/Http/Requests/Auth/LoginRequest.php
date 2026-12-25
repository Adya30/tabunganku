<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Http;

class LoginRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        if (! $this->has('cf-turnstile-response') && $this->has('turnstile_token')) {
            $this->merge([
                'cf-turnstile-response' => $this->input('turnstile_token'),
            ]);
        }
    }

    public function rules(): array
    {
        $rules = [
            'email' => ['required', 'string', 'email', 'max:255'],
            'password' => ['required', 'string'],
            'remember' => ['sometimes', 'boolean'],
            'turnstile_token' => ['nullable', 'string'],
        ];

        if ($this->turnstileSecret()) {
            $rules['cf-turnstile-response'] = ['required', 'string'];
        } else {
            $rules['cf-turnstile-response'] = ['nullable', 'string'];
        }

        return $rules;
    }

    public function messages(): array
    {
        return [
            'email.required' => 'Email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'password.required' => 'Password wajib diisi.',
            'cf-turnstile-response.required' => 'Verifikasi Turnstile wajib diselesaikan.',
        ];
    }

    public function withValidator($validator): void
    {
        $validator->after(function ($validator): void {
            if (! $this->turnstileSecret()) {
                return;
            }

            $token = (string) ($this->input('cf-turnstile-response') ?: $this->input('turnstile_token'));

            if ($token === '') {
                return;
            }

            $response = Http::asForm()->post(
                'https://challenges.cloudflare.com/turnstile/v0/siteverify',
                [
                    'secret' => $this->turnstileSecret(),
                    'response' => $token,
                    'remoteip' => $this->ip(),
                ],
            );

            if (! (bool) ($response->json('success') ?? false)) {
                $validator->errors()->add(
                    'cf-turnstile-response',
                    'Verifikasi Turnstile gagal. Coba lagi.',
                );
            }
        });
    }

    protected function turnstileSecret(): ?string
    {
        $secret = config('services.turnstile.secret_key');

        return is_string($secret) && $secret !== '' ? $secret : null;
    }
}
