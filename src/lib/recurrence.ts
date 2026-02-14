import { addDays, addWeeks, addMonths, parseISO, format } from 'date-fns';
import type { RecurrenceFrequency } from '@/types';

export function calculateNextDueDate(
  currentDueDate: string,
  frequency: RecurrenceFrequency
): string {
  const date = parseISO(currentDueDate);
  let nextDate: Date;

  switch (frequency) {
    case 'daily':
      nextDate = addDays(date, 1);
      break;
    case 'weekly':
      nextDate = addWeeks(date, 1);
      break;
    case 'monthly':
      nextDate = addMonths(date, 1);
      break;
  }

  return format(nextDate, 'yyyy-MM-dd');
}

export function shouldCreateNextInstance(
  nextDueDate: string,
  endDate: string | null
): boolean {
  if (!endDate) return true;
  return nextDueDate <= endDate;
}
