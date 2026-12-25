<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\SchedulingService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ScheduleController extends Controller
{
    public function __construct(private readonly SchedulingService $schedulingService)
    {
    }

    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        $query = DB::table('schedules');

        if ($user->role === 'tutor') {
            $tutor = DB::table('tutors')->where('user_id', $user->id)->first();
            $query->where('tutor_id', $tutor?->id ?? 0);
        }

        return response()->json($query->orderBy('day_of_week')->orderBy('start_time')->get());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'student_id' => 'required|exists:students,id',
            'tutor_id' => 'required|exists:tutors,id',
            'subject_id' => 'required|exists:subjects,id',
            'day_of_week' => 'required|in:Monday,Tuesday,Wednesday,Thursday,Friday,Saturday',
            'start_time' => 'required|date_format:H:i:s',
            'end_time' => 'required|date_format:H:i:s',
        ]);

        $this->schedulingService->ensureWithinOperatingHours($validated['start_time'], $validated['end_time']);

        if ($this->schedulingService->hasTutorConflict(
            $validated['tutor_id'],
            $validated['day_of_week'],
            $validated['start_time'],
            $validated['end_time']
        )) {
            return response()->json(['message' => 'Tutor has a scheduling conflict.'], 422);
        }

        $id = DB::table('schedules')->insertGetId([
            ...$validated,
            'hourly_rate' => 150.00,
            'status' => 'Active',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json(['id' => $id, 'message' => 'Schedule created.'], 201);
    }
}
