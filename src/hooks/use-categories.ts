'use client';

import { useEffect } from 'react';
import { useCategoryStore } from '@/stores/category.store';

export function useCategories() {
  const store = useCategoryStore();

  useEffect(() => {
    store.loadCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return store;
}
