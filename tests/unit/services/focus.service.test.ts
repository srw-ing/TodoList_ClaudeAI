import { describe, it, expect, beforeEach } from 'vitest';
import { focusService } from '@/services/focus.service';
import { taskService } from '@/services/task.service';
import { db } from '@/db/database';
import { format } from 'date-fns';

const today = format(new Date(), 'yyyy-MM-dd');

describe('FocusService', () => {
  beforeEach(async () => {
    await db.tasks.clear();
  });

  describe('setTopThree', () => {
    it('marks a task as top three', async () => {
      const task = await taskService.createTask({ title: 'Focus' });
      const updated = await focusService.setTopThree(task.id);
      expect(updated.isTopThree).toBe(true);
      expect(updated.topThreeDate).toBe(today);
    });

    it('enforces max 3 limit', async () => {
      const t1 = await taskService.createTask({ title: 'A' });
      const t2 = await taskService.createTask({ title: 'B' });
      const t3 = await taskService.createTask({ title: 'C' });
      const t4 = await taskService.createTask({ title: 'D' });

      await focusService.setTopThree(t1.id);
      await focusService.setTopThree(t2.id);
      await focusService.setTopThree(t3.id);

      await expect(focusService.setTopThree(t4.id)).rejects.toThrow('Maximum');
    });
  });

  describe('removeTopThree', () => {
    it('removes top three flag', async () => {
      const task = await taskService.createTask({ title: 'Focus' });
      await focusService.setTopThree(task.id);
      const updated = await focusService.removeTopThree(task.id);
      expect(updated.isTopThree).toBe(false);
      expect(updated.topThreeDate).toBeNull();
    });
  });

  describe('getTopThreeCount', () => {
    it('returns count of top three tasks for today', async () => {
      const t1 = await taskService.createTask({ title: 'A' });
      const t2 = await taskService.createTask({ title: 'B' });
      await focusService.setTopThree(t1.id);
      await focusService.setTopThree(t2.id);
      expect(await focusService.getTopThreeCount()).toBe(2);
    });
  });

  describe('resetDailyTopThree', () => {
    it('clears stale top three (different date)', async () => {
      const task = await taskService.createTask({ title: 'Stale' });
      await db.tasks.update(task.id, {
        isTopThree: true,
        topThreeDate: '2020-01-01',
      });

      await focusService.resetDailyTopThree();
      const updated = await taskService.getTask(task.id);
      expect(updated?.isTopThree).toBe(false);
    });
  });
});
