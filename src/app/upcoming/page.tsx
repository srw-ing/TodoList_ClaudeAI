'use client';

import { useState, useEffect } from 'react';
import { CalendarDays, CalendarClock } from 'lucide-react';
import { TaskList } from '@/components/task/task-list';
import { TaskDetail } from '@/components/task/task-detail';
import { dailyPlanningService } from '@/services/daily-planning.service';
import { taskService } from '@/services/task.service';
import { toast } from 'sonner';
import type { Task } from '@/types';

export default function UpcomingPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [detailTask, setDetailTask] = useState<Task | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const loadTasks = async () => {
    setLoading(true);
    const upcoming = await dailyPlanningService.getUpcomingTasks();
    setTasks(upcoming);
    setLoading(false);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleToggleComplete = async (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    if (task.status === 'pending') {
      await taskService.completeTask(id);
      toast.success('Task completed');
    } else {
      await taskService.revertTask(id);
      toast.success('Task reverted');
    }
    await loadTasks();
  };

  const handleEdit = (task: Task) => {
    setDetailTask(task);
    setDetailOpen(true);
  };

  const handleDelete = async (id: string) => {
    await taskService.deleteTask(id);
    toast.success('Task deleted');
    await loadTasks();
  };

  const handleDetailUpdate = async (
    id: string,
    input: { title?: string; description?: string }
  ) => {
    await taskService.updateTask(id, input);
    await loadTasks();
    toast.success('Task updated');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
          <CalendarDays className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Upcoming</h2>
          <p className="text-sm text-muted-foreground">
            Tasks scheduled for the future
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-muted/30 py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
            <CalendarClock className="h-7 w-7 text-blue-400" />
          </div>
          <p className="text-sm font-medium">No upcoming tasks</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Tasks with future due dates will appear here.
          </p>
        </div>
      ) : (
        <TaskList
          tasks={tasks}
          onToggleComplete={handleToggleComplete}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onClick={(task) => {
            setDetailTask(task);
            setDetailOpen(true);
          }}
          emptyMessage="No upcoming tasks scheduled."
        />
      )}

      <TaskDetail
        task={detailTask}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onUpdate={handleDetailUpdate}
      />
    </div>
  );
}
