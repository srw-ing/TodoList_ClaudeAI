import { describe, it, expect, beforeEach } from 'vitest';
import { tagService } from '@/services/tag.service';
import { taskService } from '@/services/task.service';
import { db } from '@/db/database';

describe('TagService', () => {
  beforeEach(async () => {
    await db.tags.clear();
    await db.tasks.clear();
  });

  describe('createTag', () => {
    it('creates a tag', async () => {
      const tag = await tagService.createTag({ name: 'urgent' });
      expect(tag.name).toBe('urgent');
    });

    it('rejects duplicate names', async () => {
      await tagService.createTag({ name: 'urgent' });
      await expect(tagService.createTag({ name: 'Urgent' })).rejects.toThrow('already exists');
    });
  });

  describe('getAllTags', () => {
    it('returns all tags', async () => {
      await tagService.createTag({ name: 'a' });
      await tagService.createTag({ name: 'b' });
      const tags = await tagService.getAllTags();
      expect(tags).toHaveLength(2);
    });
  });

  describe('deleteTag', () => {
    it('removes tag from tasks', async () => {
      const tag = await tagService.createTag({ name: 'test' });
      const task = await taskService.createTask({ title: 'T', tagIds: [tag.id] });
      await tagService.deleteTag(tag.id);

      const updated = await taskService.getTask(task.id);
      expect(updated?.tagIds).not.toContain(tag.id);
    });
  });

  describe('getTagsByTask', () => {
    it('returns tags for a task', async () => {
      const tag1 = await tagService.createTag({ name: 'a' });
      const tag2 = await tagService.createTag({ name: 'b' });
      const task = await taskService.createTask({ title: 'T', tagIds: [tag1.id, tag2.id] });

      const tags = await tagService.getTagsByTask(task.id);
      expect(tags).toHaveLength(2);
    });
  });
});
