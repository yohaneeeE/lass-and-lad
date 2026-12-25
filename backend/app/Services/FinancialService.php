<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;

class FinancialService
{
    public function getMonthlySummary(string $monthPrefix): array
    {
        $collectedRevenue = (float) DB::table('payments')
            ->where('status', 'Paid')
            ->where('created_at', 'like', "{$monthPrefix}%")
            ->sum('amount');

        $pendingVerification = (float) DB::table('payments')
            ->where('status', 'Pending Verification')
            ->sum('amount');

        $tutorCompensation = (float) DB::table('tutorial_sessions')
            ->join('tutors', 'tutorial_sessions.tutor_id', '=', 'tutors.id')
            ->where('tutorial_sessions.status', 'Completed')
            ->where('tutorial_sessions.session_date', 'like', "{$monthPrefix}%")
            ->selectRaw('COALESCE(SUM(tutorial_sessions.actual_hours * tutors.hourly_rate), 0) as total')
            ->value('total');

        $operatingExpenses = (float) DB::table('expenses')
            ->where('expense_date', 'like', "{$monthPrefix}%")
            ->sum('amount');

        $monthlyRent = (float) (DB::table('system_settings')
            ->where('key', 'monthly_rent')
            ->value('value') ?? 3000.00);

        $grossProfit = $collectedRevenue - $tutorCompensation;
        $estimatedNetProfit = $grossProfit - ($operatingExpenses + $monthlyRent);

        return [
            'collected_revenue' => round($collectedRevenue, 2),
            'pending_verification' => round($pendingVerification, 2),
            'tutor_compensation' => round($tutorCompensation, 2),
            'operating_expenses' => round($operatingExpenses, 2),
            'monthly_rent' => round($monthlyRent, 2),
            'gross_profit' => round($grossProfit, 2),
            'estimated_net_profit' => round($estimatedNetProfit, 2),
        ];
    }
}
