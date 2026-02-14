import { db } from '@/db/database';
import { generateId } from '@/lib/utils';
import { DEFAULT_CATEGORY_ID, PRIORITY_ORDER } from '@/lib/constants';
import { validationService } from '@/services/validation.service';
import {
  calculateNextDueDate,
  shouldCreateNextInstance,
} from '@/lib/recurrence';
import type {
  Task,
  CreateTaskInput,
  UpdateTaskInput,
  TaskFilter,
  TaskSort,
} from '@/types';

export const taskService = {
  async createTask(input: CreateTaskInput): Promise<Task> {
    const validation = validationService.validateTask(input);
    if (!validation.valid) {
      throw new Error(validation.errors.map((e) => e.message).join(', '));
    }

    const now = Date.now();
    let recurrenceId: string | null = null;

    if (input.recurrence) {
      const rule = {
        id: generateId(),
        frequency: input.recurrence.frequency,
        endDate: input.recurrence.endDate ?? null,
        createdAt: now,
      };
      await db.recurrenceRules.add(rule);
      recurrenceId = rule.id;
    }

    const task: Task = {
      id: generateId(),
      title: input.title,
      description: input.description ?? '',
      priority: input.priority ?? 'Medium',
      status: 'pending',
      dueDate: input.dueDate ?? null,
      dueTime: input.dueTime ?? null,
      categoryId: input.categoryId ?? DEFAULT_CATEGORY_ID,
      tagIds: input.tagIds ?? [],
      isTopThree: false,
      topThreeDate: null,
      recurrenceId,
      createdAt: now,
      updatedAt: now,
      completedAt: null,
    };

    await db.tasks.add(task);
    return task;
  },

  async getTask(id: string): Promise<Task | undefined> {
    return db.tasks.get(id);
  },

  async updateTask(id: string, input: UpdateTaskInput): Promise<Task> {
    const existing = await db.tasks.get(id);
    if (!existing) {
      throw new Error(`Task not found: ${id}`);
    }

    const validation = validationService.validateTask(input);
    if (!validation.valid) {
      throw new Error(validation.errors.map((e) => e.message).join(', '));
    }

    const updates: Partial<Task> = { updatedAt: Date.now() };
    if (input.title !== undefined) updates.title = input.title;
    if (input.description !== undefined) updates.description = input.description;
    if (input.priority !== undefined) updates.priority = input.priority;
    if (input.dueDate !== undefined) updates.dueDate = input.dueDate;
    if (input.dueTime !== undefined) updates.dueTime = input.dueTime;
    if (input.categoryId !== undefined) updates.categoryId = input.categoryId;
    if (input.tagIds !== undefined) updates.tagIds = input.tagIds;

    await db.tasks.update(id, updates);
    return { ...existing, ...updates } as Task;
  },

  async deleteTask(id: string): Promise<void> {
    await db.tasks.delete(id);
  },

  async completeTask(id: string): Promise<Task> {
    const task = await db.tasks.get(id);
    if (!task) {
      throw new Error(`Task not found: ${id}`);
    }

    const now = Date.now();
    await db.tasks.update(id, {
      status: 'completed',
      completedAt: now,
      updatedAt: now,
    });

    if (task.recurrenceId && task.dueDate) {
      const rule = await db.recurrenceRules.get(task.recurrenceId);
      if (rule) {
        const nextDueDate = calculateNextDueDate(task.dueDate, rule.frequency);
        if (shouldCreateNextInstance(nextDueDate, rule.endDate)) {
          const nextTask: Task = {
            id: generateId(),
            title: task.title,
            description: task.description,
            priority: task.priority,
            status: 'pending',
            dueDate: nextDueDate,
            dueTime: task.dueTime,
            categoryId: task.categoryId,
            tagIds: [...task.tagIds],
            isTopThree: false,
            topThreeDate: null,
            recurrenceId: task.recurrenceId,
            createdAt: now,
            updatedAt: now,
            completedAt: null,
          };
          await db.tasks.add(nextTask);
        }
      }
    }

    return { ...task, status: 'completed', completedAt: now, updatedAt: now };
  },

  async revertTask(id: string): Promise<Task> {
    const task = await db.tasks.get(id);
    if (!task) {
      throw new Error(`Task not found: ${id}`);
    }

    const now = Date.now();
    await db.tasks.update(id, {
      status: 'pending',
      completedAt: null,
      updatedAt: now,
    });

    return { ...task, status: 'pending', completedAt: null, updatedAt: now };
  },

  async getTasks(filter?: TaskFilter, sort?: TaskSort): Promise<Task[]> {
    let tasks = await db.tasks.toArray();

    if (filter) {
      if (filter.status) {
        tasks = tasks.filter((t) => t.status === filter.status);
      }
      if (filter.categoryId) {
        tasks = tasks.filter((t) => t.categoryId === filter.categoryId);
      }
      if (filter.tagId) {
        tasks = tasks.filter((t) => t.tagIds.includes(filter.tagId!));
      }
      if (filter.priority) {
        tasks = tasks.filter((t) => t.priority === filter.priority);
      }
      if (filter.dueDateFrom) {
        tasks = tasks.filter(
          (t) => t.dueDate !== null && t.dueDate >= filter.dueDateFrom!
        );
      }
      if (filter.dueDateTo) {
        tasks = tasks.filter(
          (t) => t.dueDate !== null && t.dueDate <= filter.dueDateTo!
        );
      }
      if (filter.searchQuery) {
        const query = filter.searchQuery.toLowerCase();
        tasks = tasks.filter(
          (t) =>
            t.title.toLowerCase().includes(query) ||
            t.description.toLowerCase().includes(query)
        );
      }
    }

    if (sort) {
      tasks.sort((a, b) => {
        let cmp = 0;
        switch (sort.field) {
          case 'priority':
            cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
            break;
          case 'dueDate':
            if (a.dueDate === null && b.dueDate === null) cmp = 0;
            else if (a.dueDate === null) cmp = 1;
            else if (b.dueDate === null) cmp = -1;
            else cmp = a.dueDate.localeCompare(b.dueDate);
            break;
          case 'createdAt':
            cmp = a.createdAt - b.createdAt;
            break;
        }
        if (cmp === 0) cmp = a.createdAt - b.createdAt;
        return sort.direction === 'desc' ? -cmp : cmp;
      });
    }

    return tasks;
  },

  async searchTasks(query: string): Promise<Task[]> {
    return this.getTasks({ searchQuery: query });
  },
};
