import { db } from '@/db/database';
import { generateId } from '@/lib/utils';
import { DEFAULT_CATEGORY_ID } from '@/lib/constants';
import { validationService } from '@/services/validation.service';
import type { Category, CreateCategoryInput, UpdateCategoryInput } from '@/types';

export const categoryService = {
  async createCategory(input: CreateCategoryInput): Promise<Category> {
    const validation = validationService.validateCategory(input);
    if (!validation.valid) {
      throw new Error(validation.errors.map((e) => e.message).join(', '));
    }

    const existing = await db.categories
      .filter((c) => c.name.toLowerCase() === input.name.toLowerCase())
      .first();
    if (existing) {
      throw new Error(`Category "${input.name}" already exists`);
    }

    const category: Category = {
      id: generateId(),
      name: input.name,
      color: input.color ?? '#6B7280',
      isDefault: false,
      createdAt: Date.now(),
    };

    await db.categories.add(category);
    return category;
  },

  async getCategory(id: string): Promise<Category | undefined> {
    return db.categories.get(id);
  },

  async getAllCategories(): Promise<Category[]> {
    return db.categories.toArray();
  },

  async updateCategory(id: string, input: UpdateCategoryInput): Promise<Category> {
    const existing = await db.categories.get(id);
    if (!existing) {
      throw new Error(`Category not found: ${id}`);
    }

    const validation = validationService.validateCategory(input);
    if (!validation.valid) {
      throw new Error(validation.errors.map((e) => e.message).join(', '));
    }

    if (input.name) {
      const duplicate = await db.categories
        .filter(
          (c) =>
            c.id !== id && c.name.toLowerCase() === input.name!.toLowerCase()
        )
        .first();
      if (duplicate) {
        throw new Error(`Category "${input.name}" already exists`);
      }
    }

    const updates: Partial<Category> = {};
    if (input.name !== undefined) updates.name = input.name;
    if (input.color !== undefined) updates.color = input.color;

    await db.categories.update(id, updates);
    return { ...existing, ...updates };
  },

  async deleteCategory(id: string): Promise<void> {
    if (id === DEFAULT_CATEGORY_ID) {
      throw new Error('Cannot delete the default category');
    }

    await db.tasks
      .where('categoryId')
      .equals(id)
      .modify({ categoryId: DEFAULT_CATEGORY_ID });

    await db.categories.delete(id);
  },

  async getDefaultCategory(): Promise<Category> {
    const cat = await db.categories.get(DEFAULT_CATEGORY_ID);
    if (!cat) {
      throw new Error('Default category not found');
    }
    return cat;
  },
};
