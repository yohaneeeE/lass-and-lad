<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use InvalidArgumentException;

class SchedulingService
{
    public function ensureWithinOperatingHours(string $startTime, string $endTime): void
    {
        if ($startTime < '08:00:00' || $endTime > '19:00:00' || $startTime >= $endTime) {
            throw new InvalidArgumentException('Schedules must be between 08:00 AM and 07:00 PM.');
        }
    }

    public function hasTutorConflict(int $tutorId, string $dayOfWeek, string $startTime, string $endTime, ?int $ignoreScheduleId = null): bool
    {
        return DB::table('schedules')
            ->where('tutor_id', $tutorId)
            ->where('day_of_week', $dayOfWeek)
            ->where('status', 'Active')
            ->when($ignoreScheduleId, fn ($q) => $q->where('id', '!=', $ignoreScheduleId))
            ->where(function ($q) use ($startTime, $endTime) {
                $q->where('start_time', '<', $endTime)
                  ->where('end_time', '>', $startTime);
            })
            ->exists();
    }
}
