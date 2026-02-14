import { describe, it, expect, beforeEach, vi } from 'vitest';
import { dailyPlanningService } from '@/services/daily-planning.service';
import { taskService } from '@/services/task.service';
import { db } from '@/db/database';
import { format, subDays, addDays } from 'date-fns';

const today = format(new Date(), 'yyyy-MM-dd');
const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');
const tomorrow = format(addDays(new Date(), 1), 'yyyy-MM-dd');

describe('DailyPlanningService', () => {
  beforeEach(async () => {
    await db.tasks.clear();
  });

  describe('getTodayTasks', () => {
    it('returns tasks due today', async () => {
      await taskService.createTask({ title: 'Today', dueDate: today });
      await taskService.createTask({ title: 'Tomorrow', dueDate: tomorrow });

      const tasks = await dailyPlanningService.getTodayTasks();
      expect(tasks).toHaveLength(1);
      expect(tasks[0].title).toBe('Today');
    });
  });

  describe('getUpcomingTasks', () => {
    it('returns future tasks sorted by date', async () => {
      await taskService.createTask({ title: 'Far', dueDate: format(addDays(new Date(), 5), 'yyyy-MM-dd') });
      await taskService.createTask({ title: 'Near', dueDate: tomorrow });

      const tasks = await dailyPlanningService.getUpcomingTasks();
      expect(tasks).toHaveLength(2);
      expect(tasks[0].title).toBe('Near');
    });
  });

  describe('getOverdueTasks', () => {
    it('returns overdue tasks', async () => {
      await taskService.createTask({ title: 'Overdue', dueDate: yesterday });
      await taskService.createTask({ title: 'Today', dueDate: today });

      const tasks = await dailyPlanningService.getOverdueTasks();
      expect(tasks).toHaveLength(1);
      expect(tasks[0].title).toBe('Overdue');
    });
  });

  describe('getDashboardSummary', () => {
    it('returns correct counts', async () => {
      await taskService.createTask({ title: 'Today', dueDate: today });
      await taskService.createTask({ title: 'Overdue', dueDate: yesterday });
      await taskService.createTask({ title: 'Upcoming', dueDate: tomorrow });
      const t = await taskService.createTask({ title: 'Done', dueDate: today });
      await taskService.completeTask(t.id);

      const summary = await dailyPlanningService.getDashboardSummary();
      expect(summary.todayCount).toBe(1);
      expect(summary.overdueCount).toBe(1);
      expect(summary.upcomingCount).toBe(1);
      expect(summary.completedTodayCount).toBe(1);
    });
  });
});
