'use client';

import { Clock, Trophy, TrendingUp, CheckCircle2 } from 'lucide-react';
import { useStatistics } from '@/hooks/use-statistics';
import { formatDate } from '@/lib/date';
import { Badge } from '@/components/ui/badge';

const priorityConfig: Record<string, string> = {
  High: 'bg-red-50 text-red-700 border-red-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  Low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export default function HistoryPage() {
  const { completedHistory, todayStats, loading } = useStatistics();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100">
          <Clock className="h-5 w-5 text-purple-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">History</h2>
          <p className="text-sm text-muted-foreground">
            Your completed tasks and achievements
          </p>
        </div>
      </div>

      {todayStats && (
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center">
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-emerald-700">{todayStats.completedTasks}</p>
            <p className="text-xs font-medium text-emerald-600/70">Completed Today</p>
          </div>
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-center">
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-blue-700">{todayStats.totalTasks}</p>
            <p className="text-xs font-medium text-blue-600/70">Total Today</p>
          </div>
          <div className="rounded-xl border border-purple-100 bg-purple-50 p-4 text-center">
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100">
              <Trophy className="h-4 w-4 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-purple-700">{todayStats.completionRate}%</p>
            <p className="text-xs font-medium text-purple-600/70">Completion Rate</p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      ) : completedHistory.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-muted/30 py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-50">
            <Trophy className="h-7 w-7 text-purple-400" />
          </div>
          <p className="text-sm font-medium">No completed tasks yet</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Complete some tasks to build your history!
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {completedHistory.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between rounded-xl border bg-card p-4 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">{task.title}</p>
                  {task.completedAt && (
                    <p className="text-xs text-muted-foreground">
                      Completed{' '}
                      {formatDate(
                        new Date(task.completedAt).toISOString().split('T')[0]
                      )}
                    </p>
                  )}
                </div>
              </div>
              <Badge
                variant="outline"
                className={`text-[10px] font-medium ${priorityConfig[task.priority] ?? ''}`}
              >
                {task.priority}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
