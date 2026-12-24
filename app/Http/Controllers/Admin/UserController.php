<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        $users = User::query()
            ->orderBy('created_at')
            ->get(['id', 'name', 'email', 'is_admin', 'created_at']);

        return Inertia::render('admin/users', [
            'users' => $users,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ], [
            'name.required' => 'Nama wajib diisi.',
            'name.max' => 'Nama terlalu panjang.',
            'email.required' => 'Email wajib diisi.',
            'email.email' => 'Email tidak valid.',
            'email.unique' => 'Email sudah digunakan.',
            'password.required' => 'Password wajib diisi.',
            'password.min' => 'Password minimal 8 karakter.',
            'password.confirmed' => 'Konfirmasi password tidak cocok.',
        ]);

        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'email_verified_at' => now(),
            'is_admin' => (bool) $request->boolean('is_admin'),
        ]);

        return back()->with('status', 'User baru berhasil ditambahkan.');
    }

    public function update(Request $request, User $user): RedirectResponse
    {
        abort_if($user->getKey() === $request->user()->getKey(), 422, 'Tidak bisa mengubah akun sendiri.');

        $validated = $request->validate([
            'is_admin' => ['required', 'boolean'],
        ]);

        $user->update(['is_admin' => $validated['is_admin']]);

        return back()->with('status', 'Status admin berhasil diperbarui.');
    }

    public function destroy(Request $request, User $user): RedirectResponse
    {
        abort_if($user->getKey() === $request->user()->getKey(), 422, 'Tidak bisa menghapus akun sendiri.');
        abort_if($user->is_admin, 422, 'Tidak bisa menghapus akun admin.');

        $user->delete();

        return back()->with('status', 'User berhasil dihapus.');
    }
}
