import { z } from 'zod/v4';
import type {
  CreateTaskInput,
  UpdateTaskInput,
  CreateCategoryInput,
  UpdateCategoryInput,
  CreateTagInput,
  ValidationResult,
} from '@/types';

const prioritySchema = z.enum(['High', 'Medium', 'Low']);
const recurrenceFrequencySchema = z.enum(['daily', 'weekly', 'monthly']);

const createTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(500, 'Title must be 500 characters or fewer'),
  description: z.string().max(5000, 'Description must be 5000 characters or fewer').optional(),
  priority: prioritySchema.optional(),
  dueDate: z.string().nullable().optional(),
  dueTime: z.string().nullable().optional(),
  categoryId: z.string().optional(),
  tagIds: z.array(z.string()).optional(),
  recurrence: z
    .object({
      frequency: recurrenceFrequencySchema,
      endDate: z.string().nullable().optional(),
    })
    .nullable()
    .optional(),
});

const updateTaskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(500, 'Title must be 500 characters or fewer').optional(),
  description: z.string().max(5000, 'Description must be 5000 characters or fewer').optional(),
  priority: prioritySchema.optional(),
  dueDate: z.string().nullable().optional(),
  dueTime: z.string().nullable().optional(),
  categoryId: z.string().optional(),
  tagIds: z.array(z.string()).optional(),
  recurrence: z
    .object({
      frequency: recurrenceFrequencySchema,
      endDate: z.string().nullable().optional(),
    })
    .nullable()
    .optional(),
});

const createCategorySchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be 100 characters or fewer'),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Color must be a valid hex color (#RRGGBB)')
    .optional(),
});

const updateCategorySchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be 100 characters or fewer').optional(),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Color must be a valid hex color (#RRGGBB)')
    .optional(),
});

const createTagSchema = z.object({
  name: z.string().min(1, 'Name is required').max(50, 'Name must be 50 characters or fewer'),
});

function toValidationResult(result: { success: boolean; error?: z.ZodError; data?: unknown }): ValidationResult {
  if (result.success) {
    return { valid: true, errors: [] };
  }
  const errors = (result.error?.issues ?? []).map((issue) => ({
    field: (issue.path as (string | number)[]).join('.') || 'unknown',
    message: issue.message,
  }));
  return { valid: false, errors };
}

export const validationService = {
  validateTask(input: CreateTaskInput | UpdateTaskInput): ValidationResult {
    const isCreate = 'title' in input && typeof input.title === 'string';
    const schema = isCreate ? createTaskSchema : updateTaskSchema;
    return toValidationResult(schema.safeParse(input));
  },

  validateCategory(input: CreateCategoryInput | UpdateCategoryInput): ValidationResult {
    const isCreate = 'name' in input && typeof input.name === 'string';
    const schema = isCreate ? createCategorySchema : updateCategorySchema;
    return toValidationResult(schema.safeParse(input));
  },

  validateTag(input: CreateTagInput): ValidationResult {
    return toValidationResult(createTagSchema.safeParse(input));
  },
};
