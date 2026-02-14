'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';
import type { TaskSort, SortField, SortDirection } from '@/types';

interface TaskSortProps {
  sort: TaskSort;
  onSortChange: (sort: TaskSort) => void;
}

const sortOptions: { value: SortField; label: string }[] = [
  { value: 'priority', label: 'Priority' },
  { value: 'dueDate', label: 'Due Date' },
  { value: 'createdAt', label: 'Created' },
];

export function TaskSortControl({ sort, onSortChange }: TaskSortProps) {
  const toggleDirection = () => {
    onSortChange({
      ...sort,
      direction: sort.direction === 'asc' ? 'desc' : 'asc',
    });
  };

  return (
    <div className="flex items-center gap-1">
      <Select
        value={sort.field}
        onValueChange={(v) =>
          onSortChange({ ...sort, field: v as SortField })
        }
      >
        <SelectTrigger className="w-[130px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {sortOptions.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button variant="ghost" size="icon" onClick={toggleDirection}>
        <ArrowUpDown className="h-4 w-4" />
      </Button>
    </div>
  );
}
