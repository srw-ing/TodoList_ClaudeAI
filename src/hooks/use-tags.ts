'use client';

import { useEffect } from 'react';
import { useTagStore } from '@/stores/tag.store';

export function useTags() {
  const store = useTagStore();

  useEffect(() => {
    store.loadTags();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return store;
}
