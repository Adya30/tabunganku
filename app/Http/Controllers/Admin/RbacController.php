<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\UserFeature;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RbacController extends Controller
{
    public const FEATURES = [
        'dashboard' => 'Dashboard',
        'transactions' => 'Pencatatan',
        'daily' => 'Harian',
        'monthly' => 'Bulanan',
        'routine' => 'Transaksi rutin',
        'savings' => 'Tabungan',
        'activities' => 'Kegiatan',
    ];

    public function index(Request $request): Response
    {
        $users = User::query()
            ->orderBy('name')
            ->get(['id', 'name', 'email', 'is_admin']);

        $assignments = UserFeature::query()->get(['user_id', 'feature']);

        $features = [];

        foreach (self::FEATURES as $slug => $label) {
            $assignedIds = $assignments
                ->where('feature', $slug)
                ->pluck('user_id')
                ->all();

            $features[] = [
                'slug' => $slug,
                'label' => $label,
                'users' => $users
                    ->filter(fn (User $user): bool => in_array($user->getKey(), $assignedIds, true))
                    ->values()
                    ->map(fn (User $user): array => [
                        'id' => $user->getKey(),
                        'name' => $user->name,
                        'email' => $user->email,
                    ])
                    ->all(),
            ];
        }

        return Inertia::render('admin/rbac', [
            'features' => $features,
            'users' => $users->map(fn (User $user): array => [
                'id' => $user->getKey(),
                'name' => $user->name,
                'email' => $user->email,
                'is_admin' => $user->is_admin,
            ])->all(),
        ]);
    }

    public function store(Request $request, string $feature): RedirectResponse
    {
        abort_unless(array_key_exists($feature, self::FEATURES), 404);

        $validated = $request->validate([
            'user_id' => ['required', 'uuid', 'exists:users,id'],
        ], [
            'user_id.required' => 'Pilih user.',
            'user_id.exists' => 'User tidak ditemukan.',
        ]);

        UserFeature::firstOrCreate([
            'user_id' => $validated['user_id'],
            'feature' => $feature,
        ]);

        return back()->with('status', 'Akses fitur berhasil ditambahkan.');
    }

    public function destroy(Request $request, string $feature, User $user): RedirectResponse
    {
        abort_unless(array_key_exists($feature, self::FEATURES), 404);

        UserFeature::query()
            ->where('user_id', $user->getKey())
            ->where('feature', $feature)
            ->delete();

        return back()->with('status', 'Akses fitur berhasil dihapus.');
    }
}
