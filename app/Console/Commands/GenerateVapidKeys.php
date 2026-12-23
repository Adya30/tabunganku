<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Minishlink\WebPush\VAPID;

class GenerateVapidKeys extends Command
{
    protected $signature = 'push:keys';

    protected $description = 'Buat kunci VAPID untuk notifikasi push browser';

    public function handle(): int
    {
        $keys = VAPID::createVapidKeys();

        $this->line('VAPID_PUBLIC_KEY='.$keys['publicKey']);
        $this->line('VAPID_PRIVATE_KEY='.$keys['privateKey']);

        $this->newLine();
        $this->comment('Salin dua baris di atas ke .env, lalu jalankan: php artisan config:clear');

        return self::SUCCESS;
    }
}
