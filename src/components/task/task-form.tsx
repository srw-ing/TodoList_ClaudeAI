'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CategoryPicker } from '@/components/category/category-picker';
import { TagPicker } from '@/components/tag/tag-picker';
import { PRIORITY_OPTIONS, DEFAULT_CATEGORY_ID, RECURRENCE_OPTIONS } from '@/lib/constants';
import type { CreateTaskInput, Priority, RecurrenceFrequency } from '@/types';

const taskFormSchema = z.object({
  title: z.string().min(1, 'Title is required').max(500),
  description: z.string().max(5000).optional(),
  priority: z.enum(['High', 'Medium', 'Low']),
});

type TaskFormValues = z.infer<typeof taskFormSchema>;

interface TaskFormProps {
  onSubmit: (input: CreateTaskInput) => Promise<void>;
  onCancel: () => void;
  defaultValues?: Partial<TaskFormValues> & {
    categoryId?: string;
    tagIds?: string[];
    dueDate?: string | null;
  };
}

export function TaskForm({ onSubmit, onCancel, defaultValues }: TaskFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: '',
      description: '',
      priority: 'Medium',
      ...defaultValues,
    },
  });

  const [categoryId, setCategoryId] = useState(
    defaultValues?.categoryId ?? DEFAULT_CATEGORY_ID
  );
  const [tagIds, setTagIds] = useState<string[]>(
    defaultValues?.tagIds ?? []
  );
  const [dueDate, setDueDate] = useState(defaultValues?.dueDate ?? '');
  const [recurrence, setRecurrence] = useState<RecurrenceFrequency | ''>('');

  const priority = watch('priority');

  const handleFormSubmit = async (values: TaskFormValues) => {
    await onSubmit({
      title: values.title,
      description: values.description,
      priority: values.priority as Priority,
      categoryId,
      tagIds,
      dueDate: dueDate || null,
      recurrence: recurrence
        ? { frequency: recurrence }
        : null,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div>
        <Input
          placeholder="Task title"
          {...register('title')}
          autoFocus
        />
        {errors.title && (
          <p className="mt-1 text-sm text-destructive">
            {errors.title.message}
          </p>
        )}
      </div>

      <div>
        <textarea
          placeholder="Description (optional)"
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          {...register('description')}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-sm font-medium">Priority</label>
          <Select
            value={priority}
            onValueChange={(val) => setValue('priority', val as Priority)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              {PRIORITY_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Due Date</label>
          <Input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-sm font-medium">Repeat</label>
          <Select
            value={recurrence || 'none'}
            onValueChange={(v) =>
              setRecurrence(v === 'none' ? '' : (v as RecurrenceFrequency))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="No repeat" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No repeat</SelectItem>
              {RECURRENCE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Category</label>
        <CategoryPicker value={categoryId} onValueChange={setCategoryId} />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Tags</label>
        <TagPicker selectedIds={tagIds} onChange={setTagIds} />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Task'}
        </Button>
      </div>
    </form>
  );
}
