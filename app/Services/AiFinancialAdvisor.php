<?php

namespace App\Services;

use App\Models\Activity;
use App\Models\Saving;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class AiFinancialAdvisor
{
    /**
     * @param  array<int, array{role: string, content: string}>  $messages
     * @return array{reply: string, actions: array<int, array<string, mixed>>}
     */
    public function reply(User $user, array $messages): array
    {
        $key = (string) config('services.ai.key');

        if ($key === '') {
            throw new RuntimeException(
                'Fitur AI belum aktif. Isi AI_API_KEY di file .env lalu coba lagi.',
            );
        }

        $response = Http::withToken($key)
            ->acceptJson()
            ->timeout((int) config('services.ai.timeout', 45))
            ->post(rtrim((string) config('services.ai.base_url'), '/').'/chat/completions', [
                'model' => (string) config('services.ai.model'),
                'temperature' => 0.4,
                'max_tokens' => 800,
                'tools' => $this->tools(),
                'tool_choice' => 'auto',
                'messages' => [
                    ['role' => 'system', 'content' => $this->systemPrompt($user)],
                    ...array_slice($messages, -12),
                ],
            ]);

        if ($response->failed()) {
            throw new RuntimeException($this->errorMessage($response));
        }

        $content = trim((string) $response->json('choices.0.message.content'));
        $actions = $this->actions($response, $user);

        if ($content === '' && $actions === []) {
            throw new RuntimeException('Asisten AI tidak mengirim jawaban. Coba lagi.');
        }

        return [
            'reply' => $content !== '' ? $content : $this->actionsIntro($actions),
            'actions' => $actions,
        ];
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function tools(): array
    {
        return [
            [
                'type' => 'function',
                'function' => [
                    'name' => 'catat_transaksi',
                    'description' => 'Usulkan pencatatan satu pemasukan atau pengeluaran. Data belum disimpan sampai pengguna menekan tombol simpan.',
                    'parameters' => [
                        'type' => 'object',
                        'properties' => [
                            'name' => ['type' => 'string', 'description' => 'Nama singkat transaksi, misal "Makan siang".'],
                            'amount' => ['type' => 'integer', 'description' => 'Nominal rupiah tanpa titik, misal 25000.'],
                            'date' => ['type' => 'string', 'description' => 'Tanggal format YYYY-MM-DD.'],
                            'type' => ['type' => 'string', 'enum' => ['income', 'expense']],
                            'expense_type' => ['type' => 'string', 'enum' => ['harian', 'bulanan'], 'description' => 'Wajib untuk pengeluaran.'],
                            'is_routine' => ['type' => 'boolean', 'description' => 'True jika pemasukan atau pengeluaran berulang tiap bulan.'],
                        ],
                        'required' => ['name', 'amount', 'date', 'type'],
                    ],
                ],
            ],
            [
                'type' => 'function',
                'function' => [
                    'name' => 'hapus_transaksi',
                    'description' => 'Usulkan penghapusan satu pemasukan atau pengeluaran milik pengguna. Data baru terhapus setelah pengguna menekan tombol hapus.',
                    'parameters' => [
                        'type' => 'object',
                        'properties' => [
                            'id' => ['type' => 'string', 'description' => 'ID transaksi dari daftar "Transaksi terakhir". Jangan mengarang ID.'],
                        ],
                        'required' => ['id'],
                    ],
                ],
            ],
            [
                'type' => 'function',
                'function' => [
                    'name' => 'kembalikan_transaksi',
                    'description' => 'Usulkan pengembalian data pemasukan atau pengeluaran yang terakhir dihapus.',
                    'parameters' => [
                        'type' => 'object',
                        'properties' => (object) [],
                    ],
                ],
            ],
            [
                'type' => 'function',
                'function' => [
                    'name' => 'catat_tabungan',
                    'description' => 'Usulkan penambahan tabungan baru dengan nama dan nominal. Data belum disimpan sampai pengguna menekan tombol simpan.',
                    'parameters' => [
                        'type' => 'object',
                        'properties' => [
                            'name' => ['type' => 'string', 'description' => 'Nama tabungan, misal "Dana darurat".'],
                            'amount' => ['type' => 'integer', 'description' => 'Nominal rupiah tanpa titik, misal 100000.'],
                        ],
                        'required' => ['name', 'amount'],
                    ],
                ],
            ],
            [
                'type' => 'function',
                'function' => [
                    'name' => 'ubah_tabungan',
                    'description' => 'Usulkan perubahan nama atau nominal satu tabungan milik pengguna. Data baru berubah setelah pengguna menekan tombol simpan.',
                    'parameters' => [
                        'type' => 'object',
                        'properties' => [
                            'id' => ['type' => 'string', 'description' => 'ID tabungan dari daftar "Tabungan pengguna". Jangan mengarang ID.'],
                            'name' => ['type' => 'string', 'description' => 'Nama tabungan yang baru. Kosongkan jika tidak diubah.'],
                            'amount' => ['type' => 'integer', 'description' => 'Nominal rupiah baru tanpa titik. Kosongkan jika tidak diubah.'],
                        ],
                        'required' => ['id'],
                    ],
                ],
            ],
            [
                'type' => 'function',
                'function' => [
                    'name' => 'hapus_tabungan',
                    'description' => 'Usulkan penghapusan satu tabungan milik pengguna. Data baru terhapus setelah pengguna menekan tombol hapus.',
                    'parameters' => [
                        'type' => 'object',
                        'properties' => [
                            'id' => ['type' => 'string', 'description' => 'ID tabungan dari daftar "Tabungan pengguna". Jangan mengarang ID.'],
                        ],
                        'required' => ['id'],
                    ],
                ],
            ],
            [
                'type' => 'function',
                'function' => [
                    'name' => 'catat_kegiatan',
                    'description' => 'Usulkan penambahan kegiatan baru dengan nama, jenis rutin atau harian, tanggal, jam mulai, dan jam selesai. Data belum disimpan sampai pengguna menekan tombol simpan.',
                    'parameters' => [
                        'type' => 'object',
                        'properties' => [
                            'name' => ['type' => 'string', 'description' => 'Nama kegiatan, misal "Olahraga pagi".'],
                            'type' => ['type' => 'string', 'enum' => ['rutin', 'harian'], 'description' => 'rutin untuk kegiatan berulang, harian untuk kegiatan harian.'],
                            'date' => ['type' => 'string', 'description' => 'Tanggal format YYYY-MM-DD. Harus di tahun '.now()->year.'.'],
                            'start_time' => ['type' => 'string', 'description' => 'Jam mulai format HH:MM 24 jam, misal 07:00.'],
                            'end_time' => ['type' => 'string', 'description' => 'Jam selesai format HH:MM 24 jam, harus setelah jam mulai, misal 08:00.'],
                        ],
                        'required' => ['name', 'type', 'date', 'start_time', 'end_time'],
                    ],
                ],
            ],
            [
                'type' => 'function',
                'function' => [
                    'name' => 'ubah_kegiatan',
                    'description' => 'Usulkan perubahan satu kegiatan milik pengguna. Data baru berubah setelah pengguna menekan tombol simpan.',
                    'parameters' => [
                        'type' => 'object',
                        'properties' => [
                            'id' => ['type' => 'string', 'description' => 'ID kegiatan dari daftar "Kegiatan pengguna". Jangan mengarang ID.'],
                            'name' => ['type' => 'string', 'description' => 'Nama kegiatan yang baru. Kosongkan jika tidak diubah.'],
                            'type' => ['type' => 'string', 'enum' => ['rutin', 'harian'], 'description' => 'Jenis kegiatan yang baru. Kosongkan jika tidak diubah.'],
                            'date' => ['type' => 'string', 'description' => 'Tanggal baru format YYYY-MM-DD. Kosongkan jika tidak diubah.'],
                            'start_time' => ['type' => 'string', 'description' => 'Jam mulai baru format HH:MM. Kosongkan jika tidak diubah.'],
                            'end_time' => ['type' => 'string', 'description' => 'Jam selesai baru format HH:MM. Kosongkan jika tidak diubah.'],
                        ],
                        'required' => ['id'],
                    ],
                ],
            ],
            [
                'type' => 'function',
                'function' => [
                    'name' => 'hapus_kegiatan',
                    'description' => 'Usulkan penghapusan satu kegiatan milik pengguna. Data baru terhapus setelah pengguna menekan tombol hapus.',
                    'parameters' => [
                        'type' => 'object',
                        'properties' => [
                            'id' => ['type' => 'string', 'description' => 'ID kegiatan dari daftar "Kegiatan pengguna". Jangan mengarang ID.'],
                        ],
                        'required' => ['id'],
                    ],
                ],
            ],
            [
                'type' => 'function',
                'function' => [
                    'name' => 'catat_catatan',
                    'description' => 'Usulkan penambahan catatan pada kalender tanggal tertentu. Data belum disimpan sampai pengguna menekan tombol simpan.',
                    'parameters' => [
                        'type' => 'object',
                        'properties' => [
                            'title' => ['type' => 'string', 'description' => 'Isi catatan, maksimal 120 karakter.'],
                            'date' => ['type' => 'string', 'description' => 'Tanggal format YYYY-MM-DD. Harus di tahun '.now()->year.' karena kalender hanya menampilkan tahun ini.'],
                        ],
                        'required' => ['title', 'date'],
                    ],
                ],
            ],
        ];
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function actions(Response $response, User $user): array
    {
        $calls = $response->json('choices.0.message.tool_calls');

        if (! is_array($calls)) {
            return [];
        }

        $actions = [];

        foreach ($calls as $call) {
            $name = (string) ($call['function']['name'] ?? '');
            $arguments = $call['function']['arguments'] ?? [];

            if (is_string($arguments)) {
                $arguments = json_decode($arguments, true);
            }

            if (! is_array($arguments)) {
                continue;
            }

            $action = $this->action($name, $arguments, $user);

            if ($action !== null) {
                $actions[] = $action;
            }
        }

        return array_slice($actions, 0, 5);
    }

    /**
     * @param  array<string, mixed>  $arguments
     * @return array<string, mixed>|null
     */
    private function action(string $name, array $arguments, User $user): ?array
    {
        if ($name === 'hapus_transaksi') {
            $id = trim((string) ($arguments['id'] ?? ''));
            $transaction = $id === '' ? null : $user->transactions()->whereKey($id)->first();

            return [
                'kind' => 'delete_transaction',
                'id' => $id,
                'name' => $transaction->name ?? '',
                'amount' => (int) ($transaction->amount ?? 0),
                'date' => $transaction ? $transaction->date->toDateString() : '',
                'type' => ($transaction->type ?? 'expense') === 'income' ? 'income' : 'expense',
            ];
        }

        if ($name === 'kembalikan_transaksi') {
            return ['kind' => 'restore_transaction'];
        }

        if ($name === 'catat_transaksi') {
            $type = ($arguments['type'] ?? 'expense') === 'income' ? 'income' : 'expense';

            return [
                'kind' => 'transaction',
                'name' => trim((string) ($arguments['name'] ?? '')),
                'amount' => (int) ($arguments['amount'] ?? 0),
                'date' => (string) ($arguments['date'] ?? ''),
                'type' => $type,
                'expense_type' => $type === 'expense' ? ((($arguments['expense_type'] ?? 'harian') === 'bulanan') ? 'bulanan' : 'harian') : null,
                'is_routine' => (bool) ($arguments['is_routine'] ?? false),
            ];
        }

        if ($name === 'catat_kegiatan') {
            return [
                'kind' => 'activity',
                'name' => trim((string) ($arguments['name'] ?? '')),
                'type' => ($arguments['type'] ?? 'harian') === 'rutin' ? 'rutin' : 'harian',
                'date' => (string) ($arguments['date'] ?? ''),
                'start_time' => trim((string) ($arguments['start_time'] ?? '')),
                'end_time' => trim((string) ($arguments['end_time'] ?? '')),
            ];
        }

        if ($name === 'ubah_kegiatan') {
            $id = trim((string) ($arguments['id'] ?? ''));
            $activity = $id === '' ? null : $user->activities()->whereKey($id)->first();

            if (! $activity) {
                return null;
            }

            return [
                'kind' => 'update_activity',
                'id' => $activity->id,
                'name' => isset($arguments['name']) && trim((string) $arguments['name']) !== ''
                    ? trim((string) $arguments['name'])
                    : $activity->name,
                'type' => ($arguments['type'] ?? null) === 'rutin' || ($arguments['type'] ?? null) === 'harian'
                    ? (string) $arguments['type']
                    : $activity->type,
                'date' => isset($arguments['date']) && trim((string) $arguments['date']) !== ''
                    ? trim((string) $arguments['date'])
                    : $activity->date->toDateString(),
                'start_time' => isset($arguments['start_time']) && trim((string) $arguments['start_time']) !== ''
                    ? trim((string) $arguments['start_time'])
                    : substr((string) $activity->start_time, 0, 5),
                'end_time' => isset($arguments['end_time']) && trim((string) $arguments['end_time']) !== ''
                    ? trim((string) $arguments['end_time'])
                    : substr((string) $activity->end_time, 0, 5),
            ];
        }

        if ($name === 'hapus_kegiatan') {
            $id = trim((string) ($arguments['id'] ?? ''));
            $activity = $id === '' ? null : $user->activities()->whereKey($id)->first();

            if (! $activity) {
                return null;
            }

            return [
                'kind' => 'delete_activity',
                'id' => $activity->id,
                'name' => $activity->name,
                'type' => $activity->type,
                'date' => $activity->date->toDateString(),
                'start_time' => substr((string) $activity->start_time, 0, 5),
                'end_time' => substr((string) $activity->end_time, 0, 5),
            ];
        }

        if ($name === 'catat_catatan') {
            return [
                'kind' => 'note',
                'title' => trim((string) ($arguments['title'] ?? '')),
                'date' => (string) ($arguments['date'] ?? ''),
            ];
        }

        if ($name === 'catat_tabungan') {
            return [
                'kind' => 'saving',
                'name' => trim((string) ($arguments['name'] ?? '')),
                'amount' => (int) ($arguments['amount'] ?? 0),
            ];
        }

        if ($name === 'ubah_tabungan') {
            $id = trim((string) ($arguments['id'] ?? ''));
            $saving = $id === '' ? null : $user->savings()->whereKey($id)->first();

            if (! $saving) {
                return null;
            }

            $hasName = isset($arguments['name']) && trim((string) $arguments['name']) !== '';
            $hasAmount = isset($arguments['amount']) && (int) $arguments['amount'] > 0;

            return [
                'kind' => 'update_saving',
                'id' => $saving->id,
                'name' => $hasName ? trim((string) $arguments['name']) : $saving->name,
                'amount' => $hasAmount ? (int) $arguments['amount'] : $saving->amount,
            ];
        }

        if ($name === 'hapus_tabungan') {
            $id = trim((string) ($arguments['id'] ?? ''));
            $saving = $id === '' ? null : $user->savings()->whereKey($id)->first();

            if (! $saving) {
                return null;
            }

            return [
                'kind' => 'delete_saving',
                'id' => $saving->id,
                'name' => $saving->name,
                'amount' => (int) $saving->amount,
            ];
        }

        return null;
    }

    /**
     * @param  array<int, array<string, mixed>>  $actions
     */
    private function actionsIntro(array $actions): string
    {
        $kinds = array_map(fn (array $action): string => (string) ($action['kind'] ?? ''), $actions);

        if ($kinds === ['restore_transaction']) {
            return 'Saya siap mengembalikan data yang terakhir dihapus. Periksa dulu, lalu tekan Kembalikan.';
        }

        if (array_diff($kinds, ['delete_transaction', 'delete_saving']) === []) {
            return 'Saya siap menghapus '.count($actions).' data. Periksa dulu, lalu tekan Hapus.';
        }

        return 'Saya siap menjalankan '.count($actions).' aksi. Periksa dulu, lalu tekan tombol konfirmasi.';
    }

    private function systemPrompt(User $user): string
    {
        return implode("\n", [
            'Kamu adalah asisten keuangan pribadi di aplikasi Tabunganku Invest.',
            'Jawab dalam bahasa Indonesia yang sederhana dan ramah.',
            'Beri saran keuangan yang praktis, singkat, dan bisa langsung dilakukan.',
            'Gunakan data keuangan pengguna di bawah. Jangan mengarang angka di luar data ini.',
            'Jika data kurang, minta info tambahan. Jangan beri janji keuntungan investasi.',
            '',
            'ATURAN MENCATAT DATA',
            'Pakai fungsi catat_transaksi untuk pemasukan atau pengeluaran, catat_tabungan untuk menambah tabungan, ubah_tabungan untuk mengubah tabungan, hapus_tabungan untuk menghapus tabungan, catat_catatan untuk catatan kalender, catat_kegiatan untuk kegiatan baru, ubah_kegiatan untuk mengubah kegiatan, dan hapus_kegiatan untuk menghapus kegiatan.',
            'Panggil fungsi hanya jika pengguna jelas meminta pencatatan dan nama serta nominal sudah pasti.',
            'Untuk ubah_tabungan dan hapus_tabungan, ambil id dari daftar Tabungan pengguna. Jangan mengarang id. Jika tabungan yang dimaksud belum jelas, sebut beberapa kandidat lalu tanya mana yang dimaksud.',
            'Jika nominal atau tanggal tidak jelas, tanya dulu. Jangan menebak angka.',
            'Ubah tanggal relatif (hari ini, kemarin, besok) ke format YYYY-MM-DD.',
            'Catatan kalender hanya boleh di tahun '.now()->year.'. Untuk catatan di luar tahun ini, beri tahu pengguna bahwa kalender hanya menampilkan tahun '.now()->year.'.',
            'Setelah memanggil fungsi, jelaskan singkat apa yang akan dicatat.',
            '',
            'ATURAN MENGHAPUS DAN MENGEMBALIKAN DATA',
            'Pakai hapus_transaksi untuk menghapus satu pemasukan atau pengeluaran. Ambil id dari daftar Transaksi terakhir, jangan mengarang id.',
            'Pakai hapus_tabungan untuk menghapus satu tabungan. Ambil id dari daftar Tabungan pengguna, jangan mengarang id.',
            'Pakai ubah_kegiatan dan hapus_kegiatan untuk kegiatan. Ambil id dari daftar Kegiatan pengguna, jangan mengarang id.',
            'Kegiatan wajib punya jenis rutin atau harian, tanggal di tahun '.now()->year.', jam mulai dan jam selesai format HH:MM dengan jam selesai setelah jam mulai. Jika jam belum jelas, tanya dulu.',
            'Jika transaksi yang mau dihapus belum jelas, sebut beberapa kandidat dengan tanggal dan nominal, lalu tanya mana yang dihapus.',
            'Pakai kembalikan_transaksi jika pengguna minta membatalkan atau mengembalikan data yang baru saja dihapus.',
            '',
            'Tanggal hari ini: '.now()->locale('id')->translatedFormat('d F Y'),
            '',
            $this->financialContext($user),
        ]);
    }

    private function financialContext(User $user): string
    {
        $summary = app(TransactionSummaryService::class)->forUser($user);

        $today = $this->formatPeriod($summary['today']);
        $month = $this->formatPeriod($summary['month']);
        $total = $this->formatPeriod($summary['total']);

        $routineExpense = (int) $user->transactions()
            ->where('type', 'expense')
            ->where('is_routine', true)
            ->sum('amount');

        $routineIncome = (int) $user->transactions()
            ->where('type', 'income')
            ->where('is_routine', true)
            ->sum('amount');

        $recent = $user->transactions()
            ->orderByDesc('date')
            ->orderByDesc('created_at')
            ->limit(15)
            ->get(['id', 'name', 'amount', 'date', 'type', 'expense_type', 'is_routine'])
            ->map(fn (Transaction $transaction): string => sprintf(
                '- id %s | %s: %s Rp %s (%s)%s',
                $transaction->id,
                $transaction->date->toDateString(),
                $transaction->type === 'income' ? 'Pemasukan' : 'Pengeluaran',
                number_format($transaction->amount, 0, ',', '.'),
                $transaction->name,
                $transaction->is_routine ? ', rutin' : '',
            ));

        $savings = $user->savings()
            ->orderByDesc('created_at')
            ->limit(20)
            ->get(['id', 'name', 'amount'])
            ->map(fn (Saving $saving): string => sprintf(
                '- id %s | %s: Rp %s',
                $saving->id,
                $saving->name,
                number_format($saving->amount, 0, ',', '.'),
            ));

        $activities = $user->activities()
            ->orderBy('date')
            ->orderBy('start_time')
            ->limit(30)
            ->get(['id', 'name', 'type', 'date', 'start_time', 'end_time'])
            ->map(fn (Activity $activity): string => sprintf(
                '- id %s | %s | %s | %s | %s-%s',
                $activity->id,
                $activity->date->toDateString(),
                $activity->typeLabel(),
                $activity->name,
                substr((string) $activity->start_time, 0, 5),
                substr((string) $activity->end_time, 0, 5),
            ));

        return implode("\n", [
            'DATA KEUANGAN PENGGUNA',
            'Ringkasan hari ini: '.$today,
            'Ringkasan bulan ini: '.$month,
            'Ringkasan semua waktu: '.$total,
            'Total pengeluaran rutin tercatat: Rp '.number_format($routineExpense, 0, ',', '.'),
            'Total pemasukan rutin tercatat: Rp '.number_format($routineIncome, 0, ',', '.'),
            '',
            'Transaksi terakhir:',
            ...($recent->isEmpty() ? ['- Belum ada transaksi.'] : $recent->all()),
            '',
            'Tabungan pengguna:',
            ...($savings->isEmpty() ? ['- Belum ada tabungan.'] : $savings->all()),
            '',
            'Kegiatan pengguna:',
            ...($activities->isEmpty() ? ['- Belum ada kegiatan.'] : $activities->all()),
        ]);
    }

    /**
     * @param  array{income: int, expense: int}  $period
     */
    private function formatPeriod(array $period): string
    {
        return sprintf(
            'pemasukan Rp %s, pengeluaran Rp %s, selisih Rp %s',
            number_format($period['income'], 0, ',', '.'),
            number_format($period['expense'], 0, ',', '.'),
            number_format($period['income'] - $period['expense'], 0, ',', '.'),
        );
    }

    private function errorMessage(Response $response): string
    {
        if ($response->status() === 429) {
            return 'Kuota AI gratis sedang penuh. Tunggu sebentar lalu coba lagi.';
        }

        if ($response->status() === 404) {
            return 'Model AI "'.config('services.ai.model').'" tidak tersedia. Ganti AI_MODEL di file .env, lalu jalankan php artisan config:clear.';
        }

        return 'Asisten AI sedang tidak bisa dihubungi (kode '.$response->status().'). Coba lagi.';
    }
}
