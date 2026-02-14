import { describe, it, expect, beforeEach } from 'vitest';
import { statisticsService } from '@/services/statistics.service';
import { taskService } from '@/services/task.service';
import { db } from '@/db/database';
import { format } from 'date-fns';

const today = format(new Date(), 'yyyy-MM-dd');

describe('StatisticsService', () => {
  beforeEach(async () => {
    await db.tasks.clear();
    await db.dailyStatistics.clear();
  });

  describe('getCompletedTasksHistory', () => {
    it('returns completed tasks sorted by completedAt desc', async () => {
      const t1 = await taskService.createTask({ title: 'A' });
      const t2 = await taskService.createTask({ title: 'B' });
      await taskService.completeTask(t1.id);
      await taskService.completeTask(t2.id);

      const history = await statisticsService.getCompletedTasksHistory();
      expect(history).toHaveLength(2);
      expect(history[0].title).toBe('B');
    });
  });

  describe('getDailyStatistics', () => {
    it('returns stats for a date', async () => {
      const t1 = await taskService.createTask({ title: 'A', dueDate: today });
      await taskService.completeTask(t1.id);
      await taskService.createTask({ title: 'B', dueDate: today });

      const stats = await statisticsService.getDailyStatistics(today);
      expect(stats.completedTasks).toBeGreaterThanOrEqual(1);
    });
  });

  describe('recalculateStatistics', () => {
    it('caches stats to db', async () => {
      await taskService.createTask({ title: 'A', dueDate: today });
      await statisticsService.recalculateStatistics(today);

      const cached = await db.dailyStatistics.get(today);
      expect(cached).toBeDefined();
      expect(cached?.totalTasks).toBeGreaterThanOrEqual(1);
    });
  });
});
