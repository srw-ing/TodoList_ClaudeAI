'use client';

import { create } from 'zustand';
import { tagService } from '@/services/tag.service';
import type { Tag, CreateTagInput } from '@/types';

interface TagState {
  tags: Tag[];
  loading: boolean;
  loadTags: () => Promise<void>;
  createTag: (input: CreateTagInput) => Promise<Tag>;
  deleteTag: (id: string) => Promise<void>;
}

export const useTagStore = create<TagState>((set, get) => ({
  tags: [],
  loading: false,

  loadTags: async () => {
    set({ loading: true });
    const tags = await tagService.getAllTags();
    set({ tags, loading: false });
  },

  createTag: async (input) => {
    const tag = await tagService.createTag(input);
    await get().loadTags();
    return tag;
  },

  deleteTag: async (id) => {
    await tagService.deleteTag(id);
    await get().loadTags();
  },
}));
