<?php

use App\Http\Controllers\ActivityController;
use App\Http\Controllers\Admin\RbacController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\AiActionController;
use App\Http\Controllers\AiChatController;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\LogoutController;
use App\Http\Controllers\Auth\ResetPasswordController;
use App\Http\Controllers\Auth\WebAuthnCredentialController;
use App\Http\Controllers\Auth\WebAuthnLoginController;
use App\Http\Controllers\CalendarController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PushSubscriptionController;
use App\Http\Controllers\SavingController;
use App\Http\Controllers\TransactionController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => redirect()->route(auth()->check() ? 'dashboard' : 'login'))->name('home');

Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'create'])->name('login');
    Route::post('/login', [LoginController::class, 'store'])->middleware('throttle:login');

    Route::post('/login/fingerprint/options', [WebAuthnLoginController::class, 'options'])
        ->middleware('throttle:login')
        ->name('login.fingerprint.options');
    Route::post('/login/fingerprint', [WebAuthnLoginController::class, 'authenticate'])
        ->middleware('throttle:login')
        ->name('login.fingerprint');

    Route::get('/forgot-password', [ForgotPasswordController::class, 'create'])->name('password.request');
    Route::post('/forgot-password', [ForgotPasswordController::class, 'store'])
        ->middleware('throttle:forgot-password')
        ->name('password.email');

    Route::get('/reset-password/{token}', [ResetPasswordController::class, 'create'])->name('password.reset');
    Route::post('/reset-password', [ResetPasswordController::class, 'store'])
        ->middleware('throttle:reset-password')
        ->name('password.store');
});

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', DashboardController::class)->name('dashboard');
    Route::post('/logout', [LogoutController::class, 'destroy'])->name('logout');

    Route::get('/profile', [ProfileController::class, 'index'])->name('profile');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');

    Route::get('/calendar', [CalendarController::class, 'index'])->name('calendar.index');
    Route::post('/calendar', [CalendarController::class, 'store'])->name('calendar.store');
    Route::delete('/calendar/{calendarNote}', [CalendarController::class, 'destroy'])->name('calendar.destroy');

    Route::get('/activities', [ActivityController::class, 'index'])->name('activities.index');
    Route::post('/activities', [ActivityController::class, 'store'])->name('activities.store');
    Route::put('/activities/{activity}', [ActivityController::class, 'update'])->name('activities.update');
    Route::delete('/activities/{activity}', [ActivityController::class, 'destroy'])->name('activities.destroy');

    Route::get('/transactions', [TransactionController::class, 'index'])->name('transactions.index');
    Route::get('/transactions/daily', [TransactionController::class, 'daily'])->name('transactions.daily');
    Route::get('/transactions/monthly', [TransactionController::class, 'monthly'])->name('transactions.monthly');
    Route::get('/transactions/routine', [TransactionController::class, 'routine'])->name('transactions.routine');

    Route::get('/savings', [SavingController::class, 'index'])->name('savings.index');
    Route::post('/savings', [SavingController::class, 'store'])->name('savings.store');
    Route::put('/savings/{saving}', [SavingController::class, 'update'])->name('savings.update');
    Route::delete('/savings/{saving}', [SavingController::class, 'destroy'])->name('savings.destroy');
    Route::post('/transactions', [TransactionController::class, 'store'])->name('transactions.store');
    Route::put('/transactions/{transaction}', [TransactionController::class, 'update'])->name('transactions.update');
    Route::delete('/transactions/{transaction}', [TransactionController::class, 'destroy'])->name('transactions.destroy');

    Route::post('/ai-chat', AiChatController::class)
        ->middleware('throttle:ai-chat')
        ->name('ai-chat');

    Route::post('/ai-chat/actions', AiActionController::class)
        ->middleware('throttle:ai-chat')
        ->name('ai-chat.actions');

    Route::post('/push/subscriptions', [PushSubscriptionController::class, 'store'])->name('push.subscriptions.store');
    Route::delete('/push/subscriptions', [PushSubscriptionController::class, 'destroy'])->name('push.subscriptions.destroy');

    Route::post('/settings/fingerprint/options', [WebAuthnCredentialController::class, 'options'])->name('fingerprint.options');
    Route::post('/settings/fingerprint', [WebAuthnCredentialController::class, 'store'])->name('fingerprint.store');
    Route::delete('/settings/fingerprint/{credential}', [WebAuthnCredentialController::class, 'destroy'])->name('fingerprint.destroy');

    Route::middleware('admin')->group(function () {

        Route::get('/admin/users', [UserController::class, 'index'])->name('admin.users.index');
        Route::post('/admin/users', [UserController::class, 'store'])->name('admin.users.store');
        Route::delete('/admin/users/{user}', [UserController::class, 'destroy'])->name('admin.users.destroy');

        Route::get('/admin/rbac', [RbacController::class, 'index'])->name('admin.rbac.index');
        Route::post('/admin/rbac/{feature}/users', [RbacController::class, 'store'])->name('admin.rbac.store');
        Route::delete('/admin/rbac/{feature}/users/{user}', [RbacController::class, 'destroy'])->name('admin.rbac.destroy');
    });
});
