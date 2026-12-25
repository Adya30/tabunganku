<?php

namespace App\Providers;

use App\Models\Activity;
use App\Models\CalendarNote;
use App\Models\Transaction;
use App\Observers\FinanceBroadcastObserver;
use App\Observers\PushNotificationObserver;
use Carbon\CarbonImmutable;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void {}

    public function boot(): void
    {
        $this->configureDefaults();
        $this->configureSessionSecurity();
        $this->configureRateLimiting();
        $this->configureBroadcasting();
    }

    /**
     * Pakai cookie sesi khusus HTTPS saat aplikasi berjalan di produksi.
     */
    protected function configureSessionSecurity(): void
    {
        if (config('session.secure') !== null) {
            return;
        }

        $https = str_starts_with((string) config('app.url'), 'https://');

        if (app()->isProduction() || $https) {
            config(['session.secure' => true]);
        }
    }

    protected function configureBroadcasting(): void
    {
        // Tanpa kredensial Pusher, siaran realtime dimatikan agar data tetap tersimpan.
        if (
            config('broadcasting.default') === 'pusher'
            && blank(config('broadcasting.connections.pusher.key'))
        ) {
            config(['broadcasting.default' => 'log']);
        }

        Transaction::observe(FinanceBroadcastObserver::class);
        CalendarNote::observe(FinanceBroadcastObserver::class);
        Activity::observe(FinanceBroadcastObserver::class);

        Transaction::observe(PushNotificationObserver::class);
        CalendarNote::observe(PushNotificationObserver::class);
        Activity::observe(PushNotificationObserver::class);
    }

    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }

    protected function configureRateLimiting(): void
    {
        RateLimiter::for('login', function (Request $request): Limit {
            $email = Str::lower((string) $request->input('email'));

            return Limit::perSecond(5, 30)->by(Str::transliterate($email.'|'.$request->ip()));
        });

        RateLimiter::for('forgot-password', function (Request $request): Limit {
            $email = Str::lower((string) $request->input('email'));

            return Limit::perMinute(3)->by(Str::transliterate($email.'|'.$request->ip()));
        });

        RateLimiter::for('reset-password', function (Request $request): Limit {
            $email = Str::lower((string) $request->input('email'));

            return Limit::perMinute(6)->by(Str::transliterate($email.'|'.$request->ip()));
        });

        RateLimiter::for('ai-chat', function (Request $request): array {
            $key = (string) ($request->user()?->getAuthIdentifier() ?? $request->ip());

            return [
                Limit::perMinute(60)->by($key),
                Limit::perDay(1000)->by($key),
            ];
        });
    }
}
