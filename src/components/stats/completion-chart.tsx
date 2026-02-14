'use client';

import type { DailyStatistics } from '@/types';

interface CompletionChartProps {
  stats: DailyStatistics[];
}

export function CompletionChart({ stats }: CompletionChartProps) {
  if (stats.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No statistics available yet.
      </p>
    );
  }

  const maxCompleted = Math.max(...stats.map((s) => s.completedTasks), 1);

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-medium">Daily Completions</h4>
      <div className="flex items-end gap-1" style={{ height: 120 }}>
        {stats.map((stat) => {
          const height = (stat.completedTasks / maxCompleted) * 100;
          return (
            <div
              key={stat.date}
              className="flex flex-1 flex-col items-center"
            >
              <div
                className="w-full rounded-t bg-primary transition-all"
                style={{ height: `${Math.max(height, 4)}%` }}
                title={`${stat.date}: ${stat.completedTasks} completed`}
              />
              <span className="mt-1 text-[10px] text-muted-foreground">
                {stat.date.slice(5)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
