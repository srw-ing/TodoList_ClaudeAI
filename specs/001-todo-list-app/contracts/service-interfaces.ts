/**
 * Service Layer Contracts - Todo List Application
 *
 * Since this is a client-side-only application (no backend API),
 * these interfaces define the service layer contracts between
 * UI components and the data/business logic layer.
 *
 * All services follow Constitution Principle VII:
 * Centralized Business Logic — domain logic in services only.
 */

// ============================================================
// Entity Types
// ============================================================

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

// ============================================================
// Input DTOs (Data Transfer Objects for creation/update)
// ============================================================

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

// ============================================================
// Filter & Query Types
// ============================================================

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

// ============================================================
// Service Interfaces
// ============================================================

/**
 * Core task operations (CRUD + status transitions)
 * Maps to: User Story 1 (P1), User Story 4 (P4)
 */
export interface ITaskService {
  // CRUD
  createTask(input: CreateTaskInput): Promise<Task>;
  getTask(id: string): Promise<Task | undefined>;
  updateTask(id: string, input: UpdateTaskInput): Promise<Task>;
  deleteTask(id: string): Promise<void>;

  // Status transitions
  completeTask(id: string): Promise<Task>;
  revertTask(id: string): Promise<Task>;

  // Query
  getTasks(filter?: TaskFilter, sort?: TaskSort): Promise<Task[]>;
  searchTasks(query: string): Promise<Task[]>;
}

/**
 * Daily planning and view operations
 * Maps to: User Story 2 (P2)
 */
export interface IDailyPlanningService {
  getTodayTasks(): Promise<Task[]>;
  getUpcomingTasks(limit?: number): Promise<Task[]>;
  getOverdueTasks(): Promise<Task[]>;
  getDashboardSummary(): Promise<{
    todayCount: number;
    overdueCount: number;
    upcomingCount: number;
    completedTodayCount: number;
  }>;
}

/**
 * Category management
 * Maps to: User Story 3 (P3)
 */
export interface ICategoryService {
  createCategory(input: CreateCategoryInput): Promise<Category>;
  getCategory(id: string): Promise<Category | undefined>;
  getAllCategories(): Promise<Category[]>;
  updateCategory(id: string, input: UpdateCategoryInput): Promise<Category>;
  deleteCategory(id: string): Promise<void>;
  getDefaultCategory(): Promise<Category>;
}

/**
 * Tag management
 * Maps to: User Story 3 (P3)
 */
export interface ITagService {
  createTag(input: CreateTagInput): Promise<Tag>;
  getTag(id: string): Promise<Tag | undefined>;
  getAllTags(): Promise<Tag[]>;
  deleteTag(id: string): Promise<void>;
  getTagsByTask(taskId: string): Promise<Tag[]>;
}

/**
 * Top 3 focus feature
 * Maps to: User Story 5 (P5)
 */
export interface IFocusService {
  getTopThreeTasks(): Promise<Task[]>;
  setTopThree(taskId: string): Promise<Task>;
  removeTopThree(taskId: string): Promise<Task>;
  resetDailyTopThree(): Promise<void>;
  getTopThreeCount(): Promise<number>;
}

/**
 * Progress tracking and statistics
 * Maps to: User Story 6 (P6)
 */
export interface IStatisticsService {
  getCompletedTasksHistory(range?: DateRange): Promise<Task[]>;
  getDailyStatistics(date: string): Promise<DailyStatistics>;
  getStatisticsRange(range: DateRange): Promise<DailyStatistics[]>;
  recalculateStatistics(date: string): Promise<DailyStatistics>;
}

/**
 * Notification/reminder management
 * Maps to: User Story 4 (P4)
 */
export interface INotificationService {
  requestPermission(): Promise<NotificationPermission>;
  scheduleReminder(
    taskId: string,
    minutesBefore: number
  ): Promise<void>;
  cancelReminder(taskId: string): Promise<void>;
  checkAndFireDueReminders(): Promise<void>;
}

// ============================================================
// Validation Contract
// ============================================================

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

export interface IValidationService {
  validateTask(input: CreateTaskInput | UpdateTaskInput): ValidationResult;
  validateCategory(input: CreateCategoryInput | UpdateCategoryInput): ValidationResult;
  validateTag(input: CreateTagInput): ValidationResult;
}
