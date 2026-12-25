<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class StudentController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        $query = DB::table('students');

        if ($user->role === 'parent') {
            $parent = DB::table('parents')->where('user_id', $user->id)->first();
            $studentIds = $parent
                ? DB::table('parent_students')->where('parent_id', $parent->id)->pluck('student_id')
                : collect();
            $query->whereIn('id', $studentIds);
        } elseif ($user->role === 'tutor') {
            $tutor = DB::table('tutors')->where('user_id', $user->id)->first();
            $studentIds = $tutor
                ? DB::table('schedules')->where('tutor_id', $tutor->id)->pluck('student_id')
                : collect();
            $query->whereIn('id', $studentIds);
        }

        return response()->json($query->orderBy('last_name')->paginate(20));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'student_code' => 'required|string|max:20|unique:students,student_code',
            'first_name' => 'required|string|max:80',
            'middle_name' => 'nullable|string|max:80',
            'last_name' => 'required|string|max:80',
            'grade_level' => 'required|in:Kindergarten,Grade 1,Grade 2,Grade 3,Grade 4,Grade 5,Grade 6',
            'enrollment_date' => 'required|date',
            'parent_id' => 'required|exists:parents,id',
        ]);

        $studentId = DB::transaction(function () use ($validated) {
            $id = DB::table('students')->insertGetId([
                'student_code' => $validated['student_code'],
                'first_name' => $validated['first_name'],
                'middle_name' => $validated['middle_name'] ?? null,
                'last_name' => $validated['last_name'],
                'grade_level' => $validated['grade_level'],
                'enrollment_date' => $validated['enrollment_date'],
                'status' => 'Active',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            DB::table('parent_students')->insert([
                'parent_id' => $validated['parent_id'],
                'student_id' => $id,
                'relationship' => 'Parent',
            ]);

            return $id;
        });

        return response()->json(['id' => $studentId, 'message' => 'Student enrolled.'], 201);
    }
}
