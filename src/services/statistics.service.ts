import { db } from '@/db/database';
import { format, parseISO, startOfDay, endOfDay } from 'date-fns';
import type { Task, DailyStatistics, DateRange } from '@/types';

export const statisticsService = {
  async getCompletedTasksHistory(range?: DateRange): Promise<Task[]> {
    let tasks = await db.tasks
      .where('status')
      .equals('completed')
      .toArray();

    if (range) {
      const start = startOfDay(parseISO(range.startDate)).getTime();
      const end = endOfDay(parseISO(range.endDate)).getTime();
      tasks = tasks.filter(
        (t) => t.completedAt !== null && t.completedAt >= start && t.completedAt <= end
      );
    }

    return tasks.sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0));
  },

  async getDailyStatistics(date: string): Promise<DailyStatistics> {
    const cached = await db.dailyStatistics.get(date);
    if (cached) return cached;

    return this.recalculateStatistics(date);
  },

  async getStatisticsRange(range: DateRange): Promise<DailyStatistics[]> {
    return db.dailyStatistics
      .where('date')
      .between(range.startDate, range.endDate, true, true)
      .toArray();
  },

  async recalculateStatistics(date: string): Promise<DailyStatistics> {
    const dayStart = startOfDay(parseISO(date)).getTime();
    const dayEnd = endOfDay(parseISO(date)).getTime();

    const allTasks = await db.tasks.toArray();

    const totalTasks = allTasks.filter(
      (t) => t.dueDate === date || (t.createdAt >= dayStart && t.createdAt <= dayEnd)
    ).length;

    const completedTasks = allTasks.filter(
      (t) =>
        t.status === 'completed' &&
        t.completedAt !== null &&
        t.completedAt >= dayStart &&
        t.completedAt <= dayEnd
    ).length;

    const completionRate = totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 10000) / 100
      : 0;

    const stats: DailyStatistics = {
      date,
      totalTasks,
      completedTasks,
      completionRate,
      lastUpdated: Date.now(),
    };

    await db.dailyStatistics.put(stats);
    return stats;
  },
};
