'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Pencil, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Task, UpdateTaskInput } from '@/types';

const priorityColors: Record<string, string> = {
  High: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  Medium:
    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  Low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
};

interface TaskDetailProps {
  task: Task | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: (id: string, input: UpdateTaskInput) => Promise<void>;
}

export function TaskDetail({
  task,
  open,
  onOpenChange,
  onUpdate,
}: TaskDetailProps) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  if (!task) return null;

  const startEditing = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditing(true);
  };

  const saveEdit = async () => {
    await onUpdate(task.id, {
      title: editTitle,
      description: editDescription,
    });
    setEditing(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {editing ? (
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                autoFocus
              />
            ) : (
              <span
                className={cn(
                  task.status === 'completed' &&
                    'line-through text-muted-foreground'
                )}
              >
                {task.title}
              </span>
            )}
            <Badge
              variant="secondary"
              className={cn('ml-auto text-xs', priorityColors[task.priority])}
            >
              {task.priority}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {editing ? (
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              placeholder="Description"
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              {task.description || 'No description'}
            </p>
          )}

          <div className="flex justify-end gap-2">
            {editing ? (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setEditing(false)}
                >
                  <X className="mr-1 h-4 w-4" />
                  Cancel
                </Button>
                <Button size="sm" onClick={saveEdit}>
                  <Check className="mr-1 h-4 w-4" />
                  Save
                </Button>
              </>
            ) : (
              <Button variant="outline" size="sm" onClick={startEditing}>
                <Pencil className="mr-1 h-4 w-4" />
                Edit
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
