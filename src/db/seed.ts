import { db } from './database';
import { DEFAULT_CATEGORY_ID } from '@/lib/constants';
import type { Category } from '@/types';

const defaultCategory: Category = {
  id: DEFAULT_CATEGORY_ID,
  name: 'Uncategorized',
  color: '#6B7280',
  isDefault: true,
  createdAt: Date.now(),
};

export async function seedDatabase(): Promise<void> {
  const existingDefault = await db.categories.get(DEFAULT_CATEGORY_ID);
  if (!existingDefault) {
    await db.categories.add(defaultCategory);
  }
}
