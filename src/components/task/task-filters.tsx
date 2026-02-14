'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useCategories } from '@/hooks/use-categories';
import { useTags } from '@/hooks/use-tags';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '@/lib/constants';
import { X } from 'lucide-react';
import type { TaskFilter } from '@/types';

interface TaskFiltersProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
}

export function TaskFilters({ filter, onFilterChange }: TaskFiltersProps) {
  const { categories } = useCategories();
  const { tags } = useTags();

  const hasFilters =
    filter.categoryId || filter.tagId || filter.priority || filter.status;

  const clearFilters = () => onFilterChange({});

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select
        value={filter.categoryId ?? 'all'}
        onValueChange={(v) =>
          onFilterChange({ ...filter, categoryId: v === 'all' ? undefined : v })
        }
      >
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {categories.map((cat) => (
            <SelectItem key={cat.id} value={cat.id}>
              {cat.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filter.tagId ?? 'all'}
        onValueChange={(v) =>
          onFilterChange({ ...filter, tagId: v === 'all' ? undefined : v })
        }
      >
        <SelectTrigger className="w-[120px]">
          <SelectValue placeholder="Tag" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Tags</SelectItem>
          {tags.map((tag) => (
            <SelectItem key={tag.id} value={tag.id}>
              {tag.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filter.priority ?? 'all'}
        onValueChange={(v) =>
          onFilterChange({
            ...filter,
            priority: v === 'all' ? undefined : (v as TaskFilter['priority']),
          })
        }
      >
        <SelectTrigger className="w-[120px]">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Priorities</SelectItem>
          {PRIORITY_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filter.status ?? 'all'}
        onValueChange={(v) =>
          onFilterChange({
            ...filter,
            status: v === 'all' ? undefined : (v as TaskFilter['status']),
          })
        }
      >
        <SelectTrigger className="w-[120px]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          {STATUS_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          <X className="mr-1 h-3 w-3" />
          Clear
        </Button>
      )}
    </div>
  );
}
