<?php

use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('/health', fn () => response()->json(['status' => 'ok']));

    Route::get('/workspace', function () {
        $row = \Illuminate\Support\Facades\DB::table('system_settings')
            ->where('key', 'center_workspace_state')
            ->first();
        return response()->json($row ? json_decode($row->value, true) : null);
    });

    Route::post('/workspace', function (\Illuminate\Http\Request $request) {
        \Illuminate\Support\Facades\DB::table('system_settings')->updateOrInsert(
            ['key' => 'center_workspace_state'],
            [
                'value' => json_encode($request->all()),
                'description' => 'Shared Lass & Lad workspace state',
                'updated_at' => now(),
            ]
        );
        return response()->json(['status' => 'saved']);
    });

    Route::post('/auth/register', [\App\Http\Controllers\Api\AuthController::class, 'register']);
    Route::post('/auth/login', [\App\Http\Controllers\Api\AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/auth/logout', [\App\Http\Controllers\Api\AuthController::class, 'logout']);
        Route::get('/auth/me', [\App\Http\Controllers\Api\AuthController::class, 'me']);

        Route::get('/students', [\App\Http\Controllers\Api\StudentController::class, 'index']);
        Route::post('/students', [\App\Http\Controllers\Api\StudentController::class, 'store'])->middleware('role:admin');

        Route::get('/schedules', [\App\Http\Controllers\Api\ScheduleController::class, 'index']);
        Route::post('/schedules', [\App\Http\Controllers\Api\ScheduleController::class, 'store'])->middleware('role:admin');

        Route::get('/payments', [\App\Http\Controllers\Api\PaymentController::class, 'index']);
        Route::post('/payments', [\App\Http\Controllers\Api\PaymentController::class, 'store'])->middleware('role:admin,parent');
        Route::post('/payments/{id}/verify', [\App\Http\Controllers\Api\PaymentController::class, 'verify'])->middleware('role:admin');

        Route::get('/finances/summary', [\App\Http\Controllers\Api\FinanceController::class, 'summary'])->middleware('role:admin');
    });
});
