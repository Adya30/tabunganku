<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property string $id
 * @property string $user_id
 * @property string $name
 * @property string $type
 * @property Carbon $date
 * @property string $start_time
 * @property string $end_time
 */
#[Table('activities')]
#[Fillable(['name', 'type', 'date', 'start_time', 'end_time'])]
class Activity extends Model
{
    use HasUuids;

    protected function casts(): array
    {
        return [
            'date' => 'date:Y-m-d',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function typeLabel(): string
    {
        return $this->type === 'rutin' ? 'Rutin' : 'Harian';
    }

    /**
     * Tautan buka Google Calendar untuk menyimpan kegiatan ini sebagai acara.
     */
    public function googleCalendarUrl(): string
    {
        $date = $this->date->format('Ymd');
        $start = $date.'T'.str_replace(':', '', $this->start_time);
        $end = $date.'T'.str_replace(':', '', $this->end_time);

        return 'https://calendar.google.com/calendar/render?'.http_build_query([
            'action' => 'TEMPLATE',
            'text' => $this->name,
            'dates' => $start.'/'.$end,
            'ctz' => (string) config('app.timezone', 'Asia/Jakarta'),
            'details' => 'Kegiatan '.$this->typeLabel().' dari Tabunganku Invest.',
        ]);
    }
}
