<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PaymentController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        $query = DB::table('payments');

        if ($user->role === 'parent') {
            $parent = DB::table('parents')->where('user_id', $user->id)->first();
            $query->where('parent_id', $parent?->id ?? 0);
        }

        return response()->json($query->orderByDesc('created_at')->paginate(20));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'student_id' => 'required|exists:students,id',
            'amount' => 'required|numeric|min:1',
            'method' => 'required|in:Cash,GCash,Maya,Bank Transfer,Other',
            'reference_number' => 'nullable|string|max:100|unique:payments,reference_number',
            'proof' => 'required|file|mimes:jpg,jpeg,png,pdf|max:5120',
        ]);

        $parent = DB::table('parents')->where('user_id', $request->user()->id)->firstOrFail();
        $file = $request->file('proof');
        $path = $file->store('payment_proofs', 'public');

        $paymentId = DB::transaction(function () use ($validated, $parent, $file, $path) {
            $id = DB::table('payments')->insertGetId([
                'parent_id' => $parent->id,
                'student_id' => $validated['student_id'],
                'amount' => $validated['amount'],
                'method' => $validated['method'],
                'reference_number' => $validated['reference_number'] ?? null,
                'status' => 'Pending Verification',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            DB::table('payment_proofs')->insert([
                'payment_id' => $id,
                'file_path' => $path,
                'original_name' => $file->getClientOriginalName(),
                'mime_type' => $file->getMimeType(),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            return $id;
        });

        return response()->json([
            'id' => $paymentId,
            'status' => 'Pending Verification',
            'message' => 'Payment proof submitted for admin verification.',
        ], 201);
    }

    public function verify(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'decision' => 'required|in:Paid,Rejected',
            'notes' => 'nullable|string',
        ]);

        DB::table('payments')->where('id', $id)->update([
            'status' => $validated['decision'],
            'verified_by' => $request->user()->id,
            'verified_at' => now(),
            'notes' => $validated['notes'] ?? null,
            'updated_at' => now(),
        ]);

        return response()->json(['message' => "Payment marked as {$validated['decision']}."]);
    }
}
