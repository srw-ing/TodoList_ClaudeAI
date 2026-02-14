'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { TagBadge } from './tag-badge';
import { useTags } from '@/hooks/use-tags';
import { Plus, Tag } from 'lucide-react';
import { toast } from 'sonner';

interface TagPickerProps {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

export function TagPicker({ selectedIds, onChange }: TagPickerProps) {
  const { tags, createTag } = useTags();
  const [newTagName, setNewTagName] = useState('');
  const [open, setOpen] = useState(false);

  const selectedTags = tags.filter((t) => selectedIds.includes(t.id));
  const availableTags = tags.filter((t) => !selectedIds.includes(t.id));

  const handleAddTag = (id: string) => {
    onChange([...selectedIds, id]);
  };

  const handleRemoveTag = (id: string) => {
    onChange(selectedIds.filter((tid) => tid !== id));
  };

  const handleCreateTag = async () => {
    if (!newTagName.trim()) return;
    try {
      const tag = await createTag({ name: newTagName.trim() });
      onChange([...selectedIds, tag.id]);
      setNewTagName('');
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1">
        {selectedTags.map((tag) => (
          <TagBadge
            key={tag.id}
            name={tag.name}
            onRemove={() => handleRemoveTag(tag.id)}
          />
        ))}
      </div>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm">
            <Tag className="mr-1 h-3 w-3" />
            Add Tag
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-60 p-2" align="start">
          <div className="space-y-2">
            {availableTags.map((tag) => (
              <button
                key={tag.id}
                onClick={() => {
                  handleAddTag(tag.id);
                  setOpen(false);
                }}
                className="block w-full rounded px-2 py-1 text-left text-sm hover:bg-accent"
              >
                {tag.name}
              </button>
            ))}
            <div className="flex gap-1 border-t pt-2">
              <Input
                placeholder="New tag"
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreateTag()}
                className="h-8 text-sm"
              />
              <Button size="icon" className="h-8 w-8" onClick={handleCreateTag}>
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
