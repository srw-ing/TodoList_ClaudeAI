'use client';

import { useState, useEffect } from 'react';
import {
  Plus,
  Star,
  Sparkles,
  CheckCircle2,
  CalendarPlus,
  Tag,
  Target,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { TaskList } from '@/components/task/task-list';
import { TaskForm } from '@/components/task/task-form';
import { TaskDetail } from '@/components/task/task-detail';
import { TaskSortControl } from '@/components/task/task-sort';
import { DailySummary } from '@/components/stats/daily-summary';
import { useTasks } from '@/hooks/use-tasks';
import { useFocus } from '@/hooks/use-focus';
import { useStatistics } from '@/hooks/use-statistics';
import { dailyPlanningService } from '@/services/daily-planning.service';
import { seedDatabase } from '@/db/seed';
import { toast } from 'sonner';
import type { Task, CreateTaskInput, TaskSort } from '@/types';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getTodayFormatted(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

export default function DashboardPage() {
  const {
    pendingTasks,
    completedTasks,
    loading,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
    revertTask,
  } = useTasks();

  const { topThreeTasks, setTopThree, removeTopThree, loadTopThree } =
    useFocus();
  const { todayStats, refresh: refreshStats } = useStatistics();

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [detailTask, setDetailTask] = useState<Task | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [sort, setSort] = useState<TaskSort>({
    field: 'priority',
    direction: 'asc',
  });
  const [summary, setSummary] = useState({
    todayCount: 0,
    overdueCount: 0,
    upcomingCount: 0,
    completedTodayCount: 0,
  });

  useEffect(() => {
    seedDatabase();
  }, []);

  useEffect(() => {
    dailyPlanningService.getDashboardSummary().then(setSummary);
    refreshStats();
  }, [pendingTasks, completedTasks, refreshStats]);

  const topThreeIds = new Set(topThreeTasks.map((t) => t.id));

  const sortedPendingTasks = [...pendingTasks].sort((a, b) => {
    const dir = sort.direction === 'asc' ? 1 : -1;
    if (sort.field === 'priority') {
      const order: Record<string, number> = { High: 1, Medium: 2, Low: 3 };
      const diff = order[a.priority] - order[b.priority];
      return diff !== 0 ? diff * dir : a.createdAt - b.createdAt;
    }
    if (sort.field === 'dueDate') {
      const aDate = a.dueDate || '9999-12-31';
      const bDate = b.dueDate || '9999-12-31';
      const diff = aDate.localeCompare(bDate);
      return diff !== 0 ? diff * dir : a.createdAt - b.createdAt;
    }
    return (a.createdAt - b.createdAt) * dir;
  });

  const topThreeInList = sortedPendingTasks.filter((t) =>
    topThreeIds.has(t.id)
  );
  const otherPending = sortedPendingTasks.filter(
    (t) => !topThreeIds.has(t.id)
  );

  const handleCreate = async (input: CreateTaskInput) => {
    await createTask(input);
    setFormOpen(false);
    toast.success('Task created');
  };

  const handleToggleComplete = async (id: string) => {
    const task = [...pendingTasks, ...completedTasks].find((t) => t.id === id);
    if (!task) return;
    if (task.status === 'pending') {
      await completeTask(id);
      toast.success('Task completed');
    } else {
      await revertTask(id);
      toast.success('Task reverted');
    }
    await loadTopThree();
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleEditSubmit = async (input: CreateTaskInput) => {
    if (!editingTask) return;
    await updateTask(editingTask.id, input);
    setEditingTask(null);
    setFormOpen(false);
    toast.success('Task updated');
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    toast.success('Task deleted');
  };

  const handleClick = (task: Task) => {
    setDetailTask(task);
    setDetailOpen(true);
  };

  const handleDetailUpdate = async (
    id: string,
    input: { title?: string; description?: string }
  ) => {
    await updateTask(id, input);
    const updated = [...pendingTasks, ...completedTasks].find(
      (t) => t.id === id
    );
    if (updated) {
      setDetailTask({ ...updated, ...input } as Task);
    }
    toast.success('Task updated');
  };

  const handleToggleTopThree = async (task: Task) => {
    if (topThreeIds.has(task.id)) {
      await removeTopThree(task.id);
      toast.success('Removed from Top 3');
    } else {
      await setTopThree(task.id);
      toast.success('Added to Top 3');
    }
  };

  const hasNoTasks = pendingTasks.length === 0 && completedTasks.length === 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header with greeting */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            {getGreeting()}!
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {getTodayFormatted()}
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingTask(null);
            setFormOpen(true);
          }}
          className="shadow-sm"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Task
        </Button>
      </div>

      {/* Stats */}
      <DailySummary {...summary} />

      {/* Progress bar */}
      {todayStats && todayStats.totalTasks > 0 && (
        <div className="rounded-xl border bg-card p-4 shadow-sm">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium">Today&apos;s Progress</span>
            <span className="text-muted-foreground">
              {todayStats.completedTasks} / {todayStats.totalTasks} tasks
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${todayStats.completionRate}%` }}
            />
          </div>
          <p className="mt-1.5 text-right text-xs text-muted-foreground">
            {todayStats.completionRate}% complete
          </p>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      ) : hasNoTasks ? (
        /* Welcome / How to Use onboarding */
        <div className="rounded-2xl border bg-card p-8 shadow-sm">
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold">Welcome to TodoList!</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Your personal task manager to stay organized and productive.
              Here&apos;s how to get started:
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3 rounded-xl bg-blue-50 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100">
                <CalendarPlus className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-blue-900">Create Tasks</p>
                <p className="mt-0.5 text-xs leading-relaxed text-blue-700/80">
                  Click &quot;Add Task&quot; to create tasks with title, priority, due date, and categories.
                </p>
              </div>
            </div>

            <div className="flex gap-3 rounded-xl bg-emerald-50 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-emerald-900">Complete Tasks</p>
                <p className="mt-0.5 text-xs leading-relaxed text-emerald-700/80">
                  Check the box next to a task to mark it done. Undo anytime if needed.
                </p>
              </div>
            </div>

            <div className="flex gap-3 rounded-xl bg-amber-50 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100">
                <Target className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-900">Focus Mode</p>
                <p className="mt-0.5 text-xs leading-relaxed text-amber-700/80">
                  Star up to 3 tasks as your daily focus to prioritize what matters most.
                </p>
              </div>
            </div>

            <div className="flex gap-3 rounded-xl bg-purple-50 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100">
                <Tag className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-purple-900">Organize</p>
                <p className="mt-0.5 text-xs leading-relaxed text-purple-700/80">
                  Use categories and tags to keep tasks organized. Set priorities to stay on track.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Button
              size="lg"
              onClick={() => {
                setEditingTask(null);
                setFormOpen(true);
              }}
              className="shadow-sm"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Task
            </Button>
          </div>
        </div>
      ) : (
        <>
          {/* Top 3 Focus section */}
          {topThreeInList.length > 0 && (
            <div>
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-100">
                  <Star className="h-3.5 w-3.5 text-amber-600 fill-amber-600" />
                </div>
                <h3 className="text-sm font-semibold">Top 3 Focus</h3>
              </div>
              <TaskList
                tasks={topThreeInList}
                onToggleComplete={handleToggleComplete}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onClick={handleClick}
                onToggleTopThree={handleToggleTopThree}
              />
            </div>
          )}

          {/* Tasks section */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-muted-foreground">
                Tasks ({otherPending.length})
              </h3>
              <TaskSortControl sort={sort} onSortChange={setSort} />
            </div>
            <TaskList
              tasks={otherPending}
              onToggleComplete={handleToggleComplete}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onClick={handleClick}
              onToggleTopThree={handleToggleTopThree}
              emptyMessage="No pending tasks. Click 'Add Task' to create one!"
            />
          </div>

          {/* Completed section */}
          {completedTasks.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
                Completed ({completedTasks.length})
              </h3>
              <TaskList
                tasks={completedTasks}
                onToggleComplete={handleToggleComplete}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onClick={handleClick}
              />
            </div>
          )}
        </>
      )}

      <Dialog
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditingTask(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingTask ? 'Edit Task' : 'New Task'}
            </DialogTitle>
          </DialogHeader>
          <TaskForm
            onSubmit={editingTask ? handleEditSubmit : handleCreate}
            onCancel={() => {
              setFormOpen(false);
              setEditingTask(null);
            }}
            defaultValues={
              editingTask
                ? {
                    title: editingTask.title,
                    description: editingTask.description,
                    priority: editingTask.priority,
                  }
                : undefined
            }
          />
        </DialogContent>
      </Dialog>

      <TaskDetail
        task={detailTask}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onUpdate={handleDetailUpdate}
      />
    </div>
  );
}
