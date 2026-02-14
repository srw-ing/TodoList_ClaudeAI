'use client';

import { create } from 'zustand';
import { taskService } from '@/services/task.service';
import type {
  Task,
  CreateTaskInput,
  UpdateTaskInput,
  TaskFilter,
  TaskSort,
} from '@/types';

interface TaskState {
  tasks: Task[];
  loading: boolean;
  filter: TaskFilter;
  sort: TaskSort;
  loadTasks: () => Promise<void>;
  createTask: (input: CreateTaskInput) => Promise<Task>;
  updateTask: (id: string, input: UpdateTaskInput) => Promise<Task>;
  deleteTask: (id: string) => Promise<void>;
  completeTask: (id: string) => Promise<Task>;
  revertTask: (id: string) => Promise<Task>;
  setFilter: (filter: TaskFilter) => void;
  setSort: (sort: TaskSort) => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  loading: false,
  filter: {},
  sort: { field: 'createdAt', direction: 'asc' },

  loadTasks: async () => {
    set({ loading: true });
    const { filter, sort } = get();
    const tasks = await taskService.getTasks(filter, sort);
    set({ tasks, loading: false });
  },

  createTask: async (input) => {
    const task = await taskService.createTask(input);
    await get().loadTasks();
    return task;
  },

  updateTask: async (id, input) => {
    const task = await taskService.updateTask(id, input);
    await get().loadTasks();
    return task;
  },

  deleteTask: async (id) => {
    await taskService.deleteTask(id);
    await get().loadTasks();
  },

  completeTask: async (id) => {
    const task = await taskService.completeTask(id);
    await get().loadTasks();
    return task;
  },

  revertTask: async (id) => {
    const task = await taskService.revertTask(id);
    await get().loadTasks();
    return task;
  },

  setFilter: (filter) => {
    set({ filter });
    get().loadTasks();
  },

  setSort: (sort) => {
    set({ sort });
    get().loadTasks();
  },
}));
