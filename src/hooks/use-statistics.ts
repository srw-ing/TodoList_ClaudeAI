'use client';

import { useState, useEffect, useCallback } from 'react';
import { statisticsService } from '@/services/statistics.service';
import { todayString } from '@/lib/date';
import type { Task, DailyStatistics } from '@/types';

export function useStatistics() {
  const [todayStats, setTodayStats] = useState<DailyStatistics | null>(null);
  const [completedHistory, setCompletedHistory] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const loadStats = useCallback(async () => {
    setLoading(true);
    const stats = await statisticsService.recalculateStatistics(todayString());
    setTodayStats(stats);
    const history = await statisticsService.getCompletedTasksHistory();
    setCompletedHistory(history);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return { todayStats, completedHistory, loading, refresh: loadStats };
}
