'use client';

import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  activeView: 'today' | 'upcoming' | 'history' | 'settings';
  taskFormOpen: boolean;
  taskDetailId: string | null;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setActiveView: (view: UIState['activeView']) => void;
  setTaskFormOpen: (open: boolean) => void;
  setTaskDetailId: (id: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: false,
  activeView: 'today',
  taskFormOpen: false,
  taskDetailId: null,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setActiveView: (view) => set({ activeView: view }),
  setTaskFormOpen: (open) => set({ taskFormOpen: open }),
  setTaskDetailId: (id) => set({ taskDetailId: id }),
}));
