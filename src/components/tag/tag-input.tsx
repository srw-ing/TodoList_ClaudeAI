'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { TagBadge } from './tag-badge';
import { useTags } from '@/hooks/use-tags';
import { toast } from 'sonner';

interface TagInputProps {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

export function TagInput({ selectedIds, onChange }: TagInputProps) {
  const { tags, createTag } = useTags();
  const [inputValue, setInputValue] = useState('');

  const selectedTags = tags.filter((t) => selectedIds.includes(t.id));

  const handleKeyDown = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      const name = inputValue.trim();
      const existing = tags.find(
        (t) => t.name.toLowerCase() === name.toLowerCase()
      );
      if (existing) {
        if (!selectedIds.includes(existing.id)) {
          onChange([...selectedIds, existing.id]);
        }
      } else {
        try {
          const tag = await createTag({ name });
          onChange([...selectedIds, tag.id]);
        } catch (err) {
          toast.error((err as Error).message);
        }
      }
      setInputValue('');
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1">
        {selectedTags.map((tag) => (
          <TagBadge
            key={tag.id}
            name={tag.name}
            onRemove={() => onChange(selectedIds.filter((id) => id !== tag.id))}
          />
        ))}
      </div>
      <Input
        placeholder="Type tag and press Enter"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
}
