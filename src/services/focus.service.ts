import { db } from '@/db/database';
import { todayString } from '@/lib/date';
import { MAX_TOP_THREE } from '@/lib/constants';
import type { Task } from '@/types';

export const focusService = {
  async getTopThreeTasks(): Promise<Task[]> {
    const today = todayString();
    return db.tasks
      .where('[isTopThree+topThreeDate]')
      .equals([1, today])
      .toArray();
  },

  async setTopThree(taskId: string): Promise<Task> {
    const task = await db.tasks.get(taskId);
    if (!task) {
      throw new Error(`Task not found: ${taskId}`);
    }

    const today = todayString();
    const count = await this.getTopThreeCount();
    if (count >= MAX_TOP_THREE) {
      throw new Error(`Maximum ${MAX_TOP_THREE} Top 3 tasks allowed per day`);
    }

    const now = Date.now();
    await db.tasks.update(taskId, {
      isTopThree: true,
      topThreeDate: today,
      updatedAt: now,
    });

    return { ...task, isTopThree: true, topThreeDate: today, updatedAt: now };
  },

  async removeTopThree(taskId: string): Promise<Task> {
    const task = await db.tasks.get(taskId);
    if (!task) {
      throw new Error(`Task not found: ${taskId}`);
    }

    const now = Date.now();
    await db.tasks.update(taskId, {
      isTopThree: false,
      topThreeDate: null,
      updatedAt: now,
    });

    return { ...task, isTopThree: false, topThreeDate: null, updatedAt: now };
  },

  async resetDailyTopThree(): Promise<void> {
    const today = todayString();
    const stale = await db.tasks
      .filter((t) => t.isTopThree && t.topThreeDate !== today)
      .toArray();

    for (const task of stale) {
      await db.tasks.update(task.id, {
        isTopThree: false,
        topThreeDate: null,
      });
    }
  },

  async getTopThreeCount(): Promise<number> {
    const today = todayString();
    return db.tasks
      .filter((t) => t.isTopThree && t.topThreeDate === today)
      .count();
  },
};
