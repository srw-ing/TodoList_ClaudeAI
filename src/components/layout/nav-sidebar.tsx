'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  CalendarDays,
  CheckSquare,
  Clock,
  Settings,
  X,
  ListTodo,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/stores/ui.store';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/', label: 'Today', icon: CheckSquare, description: 'Your daily tasks' },
  { href: '/upcoming', label: 'Upcoming', icon: CalendarDays, description: 'Future tasks' },
  { href: '/history', label: 'History', icon: Clock, description: 'Completed tasks' },
  { href: '/settings', label: 'Settings', icon: Settings, description: 'Preferences' },
];

export function NavSidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useUIStore();

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        aria-label="Main navigation"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r bg-sidebar text-sidebar-foreground transition-transform md:static md:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <ListTodo className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight">TodoList</h1>
              <p className="text-[11px] text-muted-foreground">Stay organized</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Menu
          </p>
          {navItems.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )}
              >
                <item.icon className={cn('h-[18px] w-[18px]', isActive ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-accent-foreground')} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t p-4">
          <div className="rounded-xl bg-accent/60 p-3">
            <p className="text-xs font-medium text-accent-foreground">Quick Tip</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              Use the star icon to mark your Top 3 focus tasks for the day.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
