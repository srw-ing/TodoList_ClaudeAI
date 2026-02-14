'use client';

import { ClipboardList } from 'lucide-react';
import { TaskItem } from './task-item';
import type { Task } from '@/types';

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onClick?: (task: Task) => void;
  onToggleTopThree?: (task: Task) => void;
  emptyMessage?: string;
}

export function TaskList({
  tasks,
  onToggleComplete,
  onEdit,
  onDelete,
  onClick,
  onToggleTopThree,
  emptyMessage = 'No tasks yet. Create one to get started!',
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/30 py-12 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <ClipboardList className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
          onClick={onClick}
          onToggleTopThree={onToggleTopThree}
        />
      ))}
    </div>
  );
}
