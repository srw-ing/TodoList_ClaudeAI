export type Priority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'pending' | 'completed';
export type RecurrenceFrequency = 'daily' | 'weekly' | 'monthly';
export type SortField = 'priority' | 'dueDate' | 'createdAt';
export type SortDirection = 'asc' | 'desc';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: TaskStatus;
  dueDate: string | null;
  dueTime: string | null;
  categoryId: string;
  tagIds: string[];
  isTopThree: boolean;
  topThreeDate: string | null;
  recurrenceId: string | null;
  createdAt: number;
  updatedAt: number;
  completedAt: number | null;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  isDefault: boolean;
  createdAt: number;
}

export interface Tag {
  id: string;
  name: string;
  createdAt: number;
}

export interface RecurrenceRule {
  id: string;
  frequency: RecurrenceFrequency;
  endDate: string | null;
  createdAt: number;
}

export interface DailyStatistics {
  date: string;
  totalTasks: number;
  completedTasks: number;
  completionRate: number;
  lastUpdated: number;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  priority?: Priority;
  dueDate?: string | null;
  dueTime?: string | null;
  categoryId?: string;
  tagIds?: string[];
  recurrence?: {
    frequency: RecurrenceFrequency;
    endDate?: string | null;
  } | null;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  priority?: Priority;
  dueDate?: string | null;
  dueTime?: string | null;
  categoryId?: string;
  tagIds?: string[];
  recurrence?: {
    frequency: RecurrenceFrequency;
    endDate?: string | null;
  } | null;
}

export interface CreateCategoryInput {
  name: string;
  color?: string;
}

export interface UpdateCategoryInput {
  name?: string;
  color?: string;
}

export interface CreateTagInput {
  name: string;
}

export interface TaskFilter {
  status?: TaskStatus;
  categoryId?: string;
  tagId?: string;
  priority?: Priority;
  dueDateFrom?: string;
  dueDateTo?: string;
  searchQuery?: string;
}

export interface TaskSort {
  field: SortField;
  direction: SortDirection;
}

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}
