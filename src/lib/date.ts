import {
  format,
  isToday as fnsIsToday,
  isBefore,
  isAfter,
  startOfDay,
  formatDistanceToNow,
  parseISO,
} from 'date-fns';

export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM d, yyyy');
}

export function formatShortDate(dateStr: string): string {
  return format(parseISO(dateStr), 'MMM d');
}

export function isToday(dateStr: string): boolean {
  return fnsIsToday(parseISO(dateStr));
}

export function isOverdue(dateStr: string): boolean {
  const date = parseISO(dateStr);
  return isBefore(startOfDay(date), startOfDay(new Date()));
}

export function isFuture(dateStr: string): boolean {
  const date = parseISO(dateStr);
  return isAfter(startOfDay(date), startOfDay(new Date()));
}

export function formatRelative(dateStr: string): string {
  return formatDistanceToNow(parseISO(dateStr), { addSuffix: true });
}

export function todayString(): string {
  return format(new Date(), 'yyyy-MM-dd');
}
