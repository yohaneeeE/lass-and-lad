<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\FinancialService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FinanceController extends Controller
{
    public function __construct(private readonly FinancialService $financialService)
    {
    }

    public function summary(Request $request): JsonResponse
    {
        $month = $request->query('month', now()->format('Y-m'));
        return response()->json($this->financialService->getMonthlySummary($month));
    }
}
