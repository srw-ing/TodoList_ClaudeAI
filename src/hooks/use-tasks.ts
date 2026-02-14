'use client';

import { useEffect } from 'react';
import { useTaskStore } from '@/stores/task.store';

export function useTasks() {
  const store = useTaskStore();

  useEffect(() => {
    store.loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pendingTasks = store.tasks.filter((t) => t.status === 'pending');
  const completedTasks = store.tasks.filter((t) => t.status === 'completed');

  return {
    ...store,
    pendingTasks,
    completedTasks,
  };
}
