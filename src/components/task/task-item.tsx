'use client';

import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Pencil, Trash2, AlertTriangle, Star, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { isOverdue } from '@/lib/date';
import { formatShortDate } from '@/lib/date';
import { CategoryBadge } from '@/components/category/category-badge';
import { TagBadge } from '@/components/tag/tag-badge';
import { useCategoryStore } from '@/stores/category.store';
import { useTagStore } from '@/stores/tag.store';
import type { Task } from '@/types';

const priorityConfig: Record<string, { color: string; dot: string }> = {
  High: {
    color: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800',
    dot: 'bg-red-500',
  },
  Medium: {
    color: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800',
    dot: 'bg-amber-500',
  },
  Low: {
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800',
    dot: 'bg-emerald-500',
  },
};

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onClick?: (task: Task) => void;
  onToggleTopThree?: (task: Task) => void;
}

export function TaskItem({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
  onClick,
  onToggleTopThree,
}: TaskItemProps) {
  const isCompleted = task.status === 'completed';
  const overdue =
    !isCompleted && task.dueDate !== null && isOverdue(task.dueDate);
  const categories = useCategoryStore((s) => s.categories);
  const tags = useTagStore((s) => s.tags);
  const category = categories.find((c) => c.id === task.categoryId);
  const taskTags = tags.filter((t) => task.tagIds.includes(t.id));
  const config = priorityConfig[task.priority] ?? priorityConfig.Medium;

  return (
    <div
      className={cn(
        'group flex items-start gap-3 rounded-xl border bg-card p-4 shadow-sm transition-all hover:shadow-md',
        isCompleted && 'opacity-50',
        overdue && 'border-red-200 bg-red-50/50 dark:border-red-800 dark:bg-red-950/30'
      )}
    >
      <div className="pt-0.5">
        <Checkbox
          checked={isCompleted}
          onCheckedChange={() => onToggleComplete(task.id)}
          aria-label={`Mark "${task.title}" as ${isCompleted ? 'pending' : 'completed'}`}
          className="h-5 w-5"
        />
      </div>

      <div
        className="min-w-0 flex-1 cursor-pointer"
        onClick={() => onClick?.(task)}
      >
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              'text-sm font-medium leading-snug',
              isCompleted && 'line-through text-muted-foreground'
            )}
          >
            {task.title}
          </p>
          <Badge
            variant="outline"
            className={cn('shrink-0 text-[10px] font-medium', config.color)}
          >
            <span className={cn('mr-1 inline-block h-1.5 w-1.5 rounded-full', config.dot)} />
            {task.priority}
          </Badge>
        </div>

        {task.description && (
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground line-clamp-2">
            {task.description}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {task.dueDate && (
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium',
                overdue
                  ? 'bg-red-100 text-red-700'
                  : 'bg-muted text-muted-foreground'
              )}
            >
              {overdue ? (
                <AlertTriangle className="h-3 w-3" />
              ) : (
                <Calendar className="h-3 w-3" />
              )}
              {formatShortDate(task.dueDate)}
            </span>
          )}
          {category && !category.isDefault && (
            <CategoryBadge name={category.name} color={category.color} />
          )}
          {taskTags.map((tag) => (
            <TagBadge key={tag.id} name={tag.name} />
          ))}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
        {onToggleTopThree && !isCompleted && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onToggleTopThree(task)}
            aria-label={task.isTopThree ? 'Remove from Top 3' : 'Add to Top 3'}
          >
            <Star
              className={cn(
                'h-4 w-4',
                task.isTopThree
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-muted-foreground'
              )}
            />
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(task)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(task.id)}
              className="text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Always-visible star for starred tasks */}
      {onToggleTopThree && !isCompleted && task.isTopThree && (
        <Star className="h-4 w-4 shrink-0 fill-amber-400 text-amber-400 group-hover:hidden" />
      )}
    </div>
  );
}
