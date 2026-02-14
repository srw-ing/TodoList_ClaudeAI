import { db } from '@/db/database';
import { generateId } from '@/lib/utils';
import { validationService } from '@/services/validation.service';
import type { Tag, CreateTagInput } from '@/types';

export const tagService = {
  async createTag(input: CreateTagInput): Promise<Tag> {
    const validation = validationService.validateTag(input);
    if (!validation.valid) {
      throw new Error(validation.errors.map((e) => e.message).join(', '));
    }

    const existing = await db.tags
      .filter((t) => t.name.toLowerCase() === input.name.toLowerCase())
      .first();
    if (existing) {
      throw new Error(`Tag "${input.name}" already exists`);
    }

    const tag: Tag = {
      id: generateId(),
      name: input.name,
      createdAt: Date.now(),
    };

    await db.tags.add(tag);
    return tag;
  },

  async getTag(id: string): Promise<Tag | undefined> {
    return db.tags.get(id);
  },

  async getAllTags(): Promise<Tag[]> {
    return db.tags.toArray();
  },

  async deleteTag(id: string): Promise<void> {
    const tasks = await db.tasks
      .filter((t) => t.tagIds.includes(id))
      .toArray();

    for (const task of tasks) {
      await db.tasks.update(task.id, {
        tagIds: task.tagIds.filter((tid) => tid !== id),
      });
    }

    await db.tags.delete(id);
  },

  async getTagsByTask(taskId: string): Promise<Tag[]> {
    const task = await db.tasks.get(taskId);
    if (!task) return [];
    const tags = await db.tags.bulkGet(task.tagIds);
    return tags.filter((t): t is Tag => t !== undefined);
  },
};
