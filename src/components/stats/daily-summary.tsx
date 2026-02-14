'use client';

import { CalendarDays, AlertTriangle, Clock, CheckCircle2 } from 'lucide-react';

interface DailySummaryProps {
  todayCount: number;
  overdueCount: number;
  upcomingCount: number;
  completedTodayCount: number;
}

const statItems = [
  {
    key: 'today',
    label: 'Due Today',
    icon: CalendarDays,
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
    valueColor: 'text-blue-700',
    borderColor: 'border-blue-100',
  },
  {
    key: 'overdue',
    label: 'Overdue',
    icon: AlertTriangle,
    bgColor: 'bg-red-50',
    iconColor: 'text-red-500',
    valueColor: 'text-red-600',
    borderColor: 'border-red-100',
  },
  {
    key: 'upcoming',
    label: 'Upcoming',
    icon: Clock,
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-500',
    valueColor: 'text-amber-600',
    borderColor: 'border-amber-100',
  },
  {
    key: 'completed',
    label: 'Done Today',
    icon: CheckCircle2,
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
    valueColor: 'text-emerald-600',
    borderColor: 'border-emerald-100',
  },
] as const;

export function DailySummary({
  todayCount,
  overdueCount,
  upcomingCount,
  completedTodayCount,
}: DailySummaryProps) {
  const values: Record<string, number> = {
    today: todayCount,
    overdue: overdueCount,
    upcoming: upcomingCount,
    completed: completedTodayCount,
  };

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {statItems.map((item) => (
        <div
          key={item.key}
          className={`relative overflow-hidden rounded-xl border ${item.borderColor} ${item.bgColor} p-4 transition-shadow hover:shadow-md`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-2xl font-bold ${item.valueColor}`}>
                {values[item.key]}
              </p>
              <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                {item.label}
              </p>
            </div>
            <div className={`rounded-lg ${item.bgColor} p-1.5`}>
              <item.icon className={`h-5 w-5 ${item.iconColor}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
