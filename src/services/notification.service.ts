import { db } from '@/db/database';

const scheduledReminders = new Map<string, ReturnType<typeof setTimeout>>();

export const notificationService = {
  async requestPermission(): Promise<NotificationPermission> {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return 'denied';
    }
    return Notification.requestPermission();
  },

  async scheduleReminder(taskId: string, minutesBefore: number): Promise<void> {
    const task = await db.tasks.get(taskId);
    if (!task || !task.dueDate || !task.dueTime) return;

    this.cancelReminder(taskId);

    const dueDateTime = new Date(`${task.dueDate}T${task.dueTime}`);
    const reminderTime = dueDateTime.getTime() - minutesBefore * 60 * 1000;
    const delay = reminderTime - Date.now();

    if (delay <= 0) return;

    const timerId = setTimeout(() => {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Task Reminder', {
          body: `"${task.title}" is due in ${minutesBefore} minutes`,
        });
      }
      scheduledReminders.delete(taskId);
    }, delay);

    scheduledReminders.set(taskId, timerId);
  },

  async cancelReminder(taskId: string): Promise<void> {
    const timerId = scheduledReminders.get(taskId);
    if (timerId) {
      clearTimeout(timerId);
      scheduledReminders.delete(taskId);
    }
  },

  async checkAndFireDueReminders(): Promise<void> {
    const tasks = await db.tasks
      .where('status')
      .equals('pending')
      .toArray();

    const now = Date.now();
    for (const task of tasks) {
      if (!task.dueDate || !task.dueTime) continue;
      const dueTime = new Date(`${task.dueDate}T${task.dueTime}`).getTime();
      if (dueTime - now <= 15 * 60 * 1000 && dueTime > now) {
        if (
          'Notification' in window &&
          Notification.permission === 'granted' &&
          !scheduledReminders.has(task.id)
        ) {
          await this.scheduleReminder(task.id, 15);
        }
      }
    }
  },
};
