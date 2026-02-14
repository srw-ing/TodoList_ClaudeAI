'use client';

import { useState, useEffect, useCallback } from 'react';
import { focusService } from '@/services/focus.service';
import type { Task } from '@/types';

export function useFocus() {
  const [topThreeTasks, setTopThreeTasks] = useState<Task[]>([]);
  const [topThreeCount, setTopThreeCount] = useState(0);

  const loadTopThree = useCallback(async () => {
    const tasks = await focusService.getTopThreeTasks();
    setTopThreeTasks(tasks);
    const count = await focusService.getTopThreeCount();
    setTopThreeCount(count);
  }, []);

  useEffect(() => {
    focusService.resetDailyTopThree().then(loadTopThree);
  }, [loadTopThree]);

  const setTopThree = async (taskId: string) => {
    await focusService.setTopThree(taskId);
    await loadTopThree();
  };

  const removeTopThree = async (taskId: string) => {
    await focusService.removeTopThree(taskId);
    await loadTopThree();
  };

  return {
    topThreeTasks,
    topThreeCount,
    setTopThree,
    removeTopThree,
    loadTopThree,
  };
}
