'use client';

import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCategories } from '@/hooks/use-categories';
import { DEFAULT_CATEGORY_ID } from '@/lib/constants';
import { toast } from 'sonner';

const colorOptions = [
  '#3B82F6', '#10B981', '#8B5CF6', '#EF4444',
  '#F59E0B', '#EC4899', '#14B8A6', '#6B7280',
];

export function CategoryManager() {
  const { categories, createCategory, updateCategory, deleteCategory } =
    useCategories();
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState(colorOptions[0]);

  const handleCreate = async () => {
    if (!newName.trim()) return;
    try {
      await createCategory({ name: newName.trim(), color: newColor });
      setNewName('');
      toast.success('Category created');
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteCategory(id);
      toast.success('Category deleted');
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Categories</h3>

      <div className="flex gap-2">
        <Input
          placeholder="New category name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
        />
        <div className="flex gap-1">
          {colorOptions.map((color) => (
            <button
              key={color}
              className={`h-8 w-8 rounded-full border-2 ${
                newColor === color ? 'border-foreground' : 'border-transparent'
              }`}
              style={{ backgroundColor: color }}
              onClick={() => setNewColor(color)}
              type="button"
              aria-label={`Select color ${color}`}
            />
          ))}
        </div>
        <Button onClick={handleCreate} size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-2">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex items-center justify-between rounded-md border p-3"
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-4 w-4 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
              <span className="text-sm font-medium">{cat.name}</span>
              {cat.isDefault && (
                <span className="text-xs text-muted-foreground">(default)</span>
              )}
            </div>
            {!cat.isDefault && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive"
                onClick={() => handleDelete(cat.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
