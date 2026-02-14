'use client';

import { Menu, ListTodo } from 'lucide-react';
import { useUIStore } from '@/stores/ui.store';
import { Button } from '@/components/ui/button';

export function Header() {
  const { toggleSidebar } = useUIStore();

  return (
    <header className="flex items-center gap-3 border-b bg-card px-4 py-3 md:hidden">
      <Button variant="ghost" size="icon" onClick={toggleSidebar} aria-label="Open navigation menu">
        <Menu className="h-5 w-5" />
      </Button>
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <ListTodo className="h-4 w-4" />
        </div>
        <h1 className="text-base font-bold tracking-tight">TodoList</h1>
      </div>
    </header>
  );
}
