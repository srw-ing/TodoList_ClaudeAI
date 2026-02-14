import { describe, it, expect, beforeEach } from 'vitest';
import { taskService } from '@/services/task.service';
import { db } from '@/db/database';

describe('TaskService', () => {
  beforeEach(async () => {
    await db.tasks.clear();
  });

  describe('createTask', () => {
    it('creates a task with defaults', async () => {
      const task = await taskService.createTask({ title: 'Test task' });
      expect(task.title).toBe('Test task');
      expect(task.priority).toBe('Medium');
      expect(task.status).toBe('pending');
      expect(task.description).toBe('');
      expect(task.completedAt).toBeNull();
    });

    it('creates a task with custom priority', async () => {
      const task = await taskService.createTask({
        title: 'High priority',
        priority: 'High',
      });
      expect(task.priority).toBe('High');
    });

    it('rejects empty title', async () => {
      await expect(taskService.createTask({ title: '' })).rejects.toThrow();
    });
  });

  describe('getTask', () => {
    it('returns a task by id', async () => {
      const created = await taskService.createTask({ title: 'Find me' });
      const found = await taskService.getTask(created.id);
      expect(found?.title).toBe('Find me');
    });

    it('returns undefined for missing id', async () => {
      const result = await taskService.getTask('nonexistent');
      expect(result).toBeUndefined();
    });
  });

  describe('updateTask', () => {
    it('updates task title', async () => {
      const task = await taskService.createTask({ title: 'Original' });
      const updated = await taskService.updateTask(task.id, {
        title: 'Updated',
      });
      expect(updated.title).toBe('Updated');
    });

    it('throws for nonexistent task', async () => {
      await expect(
        taskService.updateTask('bad-id', { title: 'x' })
      ).rejects.toThrow('Task not found');
    });
  });

  describe('deleteTask', () => {
    it('removes the task from db', async () => {
      const task = await taskService.createTask({ title: 'Delete me' });
      await taskService.deleteTask(task.id);
      const found = await taskService.getTask(task.id);
      expect(found).toBeUndefined();
    });
  });

  describe('completeTask', () => {
    it('marks a task as completed', async () => {
      const task = await taskService.createTask({ title: 'Complete me' });
      const completed = await taskService.completeTask(task.id);
      expect(completed.status).toBe('completed');
      expect(completed.completedAt).not.toBeNull();
    });
  });

  describe('revertTask', () => {
    it('reverts a completed task to pending', async () => {
      const task = await taskService.createTask({ title: 'Revert me' });
      await taskService.completeTask(task.id);
      const reverted = await taskService.revertTask(task.id);
      expect(reverted.status).toBe('pending');
      expect(reverted.completedAt).toBeNull();
    });
  });

  describe('getTasks', () => {
    it('filters by status', async () => {
      await taskService.createTask({ title: 'Pending' });
      const t2 = await taskService.createTask({ title: 'Done' });
      await taskService.completeTask(t2.id);

      const pending = await taskService.getTasks({ status: 'pending' });
      expect(pending).toHaveLength(1);
      expect(pending[0].title).toBe('Pending');
    });

    it('sorts by priority', async () => {
      await taskService.createTask({ title: 'Low', priority: 'Low' });
      await taskService.createTask({ title: 'High', priority: 'High' });
      await taskService.createTask({ title: 'Medium', priority: 'Medium' });

      const sorted = await taskService.getTasks(undefined, {
        field: 'priority',
        direction: 'asc',
      });
      expect(sorted.map((t) => t.priority)).toEqual([
        'High',
        'Medium',
        'Low',
      ]);
    });
  });

  describe('searchTasks', () => {
    it('finds tasks by title', async () => {
      await taskService.createTask({ title: 'Buy groceries' });
      await taskService.createTask({ title: 'Read a book' });

      const results = await taskService.searchTasks('grocer');
      expect(results).toHaveLength(1);
      expect(results[0].title).toBe('Buy groceries');
    });
  });
});
