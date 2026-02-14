import Dexie, { type Table } from 'dexie';
import type {
  Task,
  Category,
  Tag,
  RecurrenceRule,
  DailyStatistics,
} from '@/types';

export class TodoDatabase extends Dexie {
  tasks!: Table<Task>;
  categories!: Table<Category>;
  tags!: Table<Tag>;
  recurrenceRules!: Table<RecurrenceRule>;
  dailyStatistics!: Table<DailyStatistics>;

  constructor() {
    super('TodoDatabase');

    this.version(1).stores({
      tasks:
        'id, priority, status, dueDate, categoryId, ' +
        'isTopThree, topThreeDate, recurrenceId, ' +
        'createdAt, updatedAt, completedAt, ' +
        '[status+dueDate], [categoryId+status], ' +
        '[isTopThree+topThreeDate]',
      categories: 'id, name, isDefault',
      tags: 'id, name',
      recurrenceRules: 'id, frequency',
      dailyStatistics: 'date',
    });
  }
}

export const db = new TodoDatabase();
