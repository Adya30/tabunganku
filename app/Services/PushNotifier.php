<?php

namespace App\Services;

use App\Models\PushSubscription;
use App\Models\User;
use Illuminate\Support\Facades\Log;
use Minishlink\WebPush\Subscription;
use Minishlink\WebPush\WebPush;
use Throwable;

class PushNotifier
{
    public function isConfigured(): bool
    {
        return filled(config('webpush.vapid.public_key'))
            && filled(config('webpush.vapid.private_key'));
    }

    /**
     * Kirim notifikasi ke semua perangkat milik satu pengguna.
     */
    public function send(User $user, string $title, string $body, string $url = '/dashboard'): void
    {
        if (! $this->isConfigured()) {
            Log::warning('Push notification dilewati: VAPID belum dikonfigurasi.');

            return;
        }

        $subscriptions = $user->pushSubscriptions()->get();

        if ($subscriptions->isEmpty()) {
            Log::info('Push notification dilewati: belum ada perangkat terdaftar.', [
                'user_id' => $user->id,
            ]);

            return;
        }

        try {
            $webPush = new WebPush([
                'VAPID' => [
                    'subject' => $this->subject(),
                    'publicKey' => (string) config('webpush.vapid.public_key'),
                    'privateKey' => (string) config('webpush.vapid.private_key'),
                ],
            ]);

            foreach ($subscriptions as $subscription) {
                $webPush->queueNotification(
                    Subscription::create([
                        'endpoint' => $subscription->endpoint,
                        'publicKey' => $subscription->public_key,
                        'authToken' => $subscription->auth_token,
                        'contentEncoding' => $subscription->content_encoding,
                    ]),
                    json_encode([
                        'title' => $title,
                        'body' => $body,
                        'url' => $url,
                    ], JSON_UNESCAPED_UNICODE),
                );
            }

            foreach ($webPush->flush() as $report) {
                if ($report->isSuccess()) {
                    continue;
                }

                $endpoint = $report->getEndpoint();

                if ($report->isSubscriptionExpired()) {
                    PushSubscription::query()->where('endpoint', $endpoint)->delete();
                }

                Log::warning('Push notification gagal: '.$report->getReason());
            }
        } catch (Throwable $exception) {
            Log::warning('Push notification error: '.$exception->getMessage());
        }
    }

    /**
     * Web Push mewajibkan subject berupa mailto: atau https://.
     * Nilai APP_URL biasa (misalnya http://domain) tidak valid.
     */
    private function subject(): string
    {
        $subject = (string) config('webpush.vapid.subject');

        if (str_starts_with($subject, 'mailto:') || str_starts_with($subject, 'https://')) {
            return $subject;
        }

        $host = parse_url((string) config('app.url'), PHP_URL_HOST) ?: 'localhost';

        return 'mailto:admin@'.$host;
    }
}
