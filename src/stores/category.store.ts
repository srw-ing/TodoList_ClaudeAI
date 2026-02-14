'use client';

import { create } from 'zustand';
import { categoryService } from '@/services/category.service';
import type { Category, CreateCategoryInput, UpdateCategoryInput } from '@/types';

interface CategoryState {
  categories: Category[];
  loading: boolean;
  loadCategories: () => Promise<void>;
  createCategory: (input: CreateCategoryInput) => Promise<Category>;
  updateCategory: (id: string, input: UpdateCategoryInput) => Promise<Category>;
  deleteCategory: (id: string) => Promise<void>;
}

export const useCategoryStore = create<CategoryState>((set, get) => ({
  categories: [],
  loading: false,

  loadCategories: async () => {
    set({ loading: true });
    const categories = await categoryService.getAllCategories();
    set({ categories, loading: false });
  },

  createCategory: async (input) => {
    const category = await categoryService.createCategory(input);
    await get().loadCategories();
    return category;
  },

  updateCategory: async (id, input) => {
    const category = await categoryService.updateCategory(id, input);
    await get().loadCategories();
    return category;
  },

  deleteCategory: async (id) => {
    await categoryService.deleteCategory(id);
    await get().loadCategories();
  },
}));
