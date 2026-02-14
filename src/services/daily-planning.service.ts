import { db } from '@/db/database';
import { todayString } from '@/lib/date';
import type { Task } from '@/types';

export const dailyPlanningService = {
  async getTodayTasks(): Promise<Task[]> {
    const today = todayString();
    return db.tasks
      .where('[status+dueDate]')
      .equals(['pending', today])
      .toArray();
  },

  async getUpcomingTasks(limit = 50): Promise<Task[]> {
    const today = todayString();
    const tasks = await db.tasks
      .where('status')
      .equals('pending')
      .toArray();

    return tasks
      .filter((t) => t.dueDate !== null && t.dueDate > today)
      .sort((a, b) => (a.dueDate! > b.dueDate! ? 1 : -1))
      .slice(0, limit);
  },

  async getOverdueTasks(): Promise<Task[]> {
    const today = todayString();
    const tasks = await db.tasks
      .where('status')
      .equals('pending')
      .toArray();

    return tasks.filter((t) => t.dueDate !== null && t.dueDate < today);
  },

  async getDashboardSummary(): Promise<{
    todayCount: number;
    overdueCount: number;
    upcomingCount: number;
    completedTodayCount: number;
  }> {
    const today = todayString();
    const allTasks = await db.tasks.toArray();

    const todayCount = allTasks.filter(
      (t) => t.status === 'pending' && t.dueDate === today
    ).length;

    const overdueCount = allTasks.filter(
      (t) => t.status === 'pending' && t.dueDate !== null && t.dueDate < today
    ).length;

    const upcomingCount = allTasks.filter(
      (t) => t.status === 'pending' && t.dueDate !== null && t.dueDate > today
    ).length;

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const completedTodayCount = allTasks.filter(
      (t) =>
        t.status === 'completed' &&
        t.completedAt !== null &&
        t.completedAt >= startOfToday.getTime()
    ).length;

    return { todayCount, overdueCount, upcomingCount, completedTodayCount };
  },
};
