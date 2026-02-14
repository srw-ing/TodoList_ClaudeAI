'use client';

import { Badge } from '@/components/ui/badge';

interface TagBadgeProps {
  name: string;
  onRemove?: () => void;
}

export function TagBadge({ name, onRemove }: TagBadgeProps) {
  return (
    <Badge variant="secondary" className="text-xs">
      {name}
      {onRemove && (
        <button
          onClick={onRemove}
          className="ml-1 text-muted-foreground hover:text-foreground"
          aria-label={`Remove tag ${name}`}
        >
          &times;
        </button>
      )}
    </Badge>
  );
}
