import { describe, it, expect, beforeEach } from 'vitest';
import { categoryService } from '@/services/category.service';
import { taskService } from '@/services/task.service';
import { db } from '@/db/database';
import { seedDatabase } from '@/db/seed';
import { DEFAULT_CATEGORY_ID } from '@/lib/constants';

describe('CategoryService', () => {
  beforeEach(async () => {
    await db.categories.clear();
    await db.tasks.clear();
    await seedDatabase();
  });

  describe('createCategory', () => {
    it('creates a category', async () => {
      const cat = await categoryService.createCategory({ name: 'Work', color: '#3B82F6' });
      expect(cat.name).toBe('Work');
      expect(cat.color).toBe('#3B82F6');
      expect(cat.isDefault).toBe(false);
    });

    it('rejects duplicate names (case-insensitive)', async () => {
      await categoryService.createCategory({ name: 'Work' });
      await expect(categoryService.createCategory({ name: 'work' })).rejects.toThrow('already exists');
    });
  });

  describe('getAllCategories', () => {
    it('includes default category', async () => {
      const categories = await categoryService.getAllCategories();
      expect(categories.some((c) => c.isDefault)).toBe(true);
    });
  });

  describe('updateCategory', () => {
    it('updates category name', async () => {
      const cat = await categoryService.createCategory({ name: 'Work' });
      const updated = await categoryService.updateCategory(cat.id, { name: 'Office' });
      expect(updated.name).toBe('Office');
    });
  });

  describe('deleteCategory', () => {
    it('reassigns tasks to default category', async () => {
      const cat = await categoryService.createCategory({ name: 'Work' });
      const task = await taskService.createTask({ title: 'Test', categoryId: cat.id });
      await categoryService.deleteCategory(cat.id);

      const updated = await taskService.getTask(task.id);
      expect(updated?.categoryId).toBe(DEFAULT_CATEGORY_ID);
    });

    it('cannot delete default category', async () => {
      await expect(categoryService.deleteCategory(DEFAULT_CATEGORY_ID)).rejects.toThrow('Cannot delete');
    });
  });

  describe('getDefaultCategory', () => {
    it('returns the default category', async () => {
      const cat = await categoryService.getDefaultCategory();
      expect(cat.isDefault).toBe(true);
      expect(cat.name).toBe('Uncategorized');
    });
  });
});
