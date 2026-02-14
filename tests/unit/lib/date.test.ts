import { describe, it, expect } from 'vitest';
import { isToday, isOverdue, isFuture, formatDate, todayString } from '@/lib/date';
import { format, subDays, addDays } from 'date-fns';

const today = format(new Date(), 'yyyy-MM-dd');
const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');
const tomorrow = format(addDays(new Date(), 1), 'yyyy-MM-dd');

describe('date utilities', () => {
  describe('isToday', () => {
    it('returns true for today', () => {
      expect(isToday(today)).toBe(true);
    });
    it('returns false for yesterday', () => {
      expect(isToday(yesterday)).toBe(false);
    });
  });

  describe('isOverdue', () => {
    it('returns true for past dates', () => {
      expect(isOverdue(yesterday)).toBe(true);
    });
    it('returns false for today', () => {
      expect(isOverdue(today)).toBe(false);
    });
    it('returns false for future dates', () => {
      expect(isOverdue(tomorrow)).toBe(false);
    });
  });

  describe('isFuture', () => {
    it('returns true for future dates', () => {
      expect(isFuture(tomorrow)).toBe(true);
    });
    it('returns false for today', () => {
      expect(isFuture(today)).toBe(false);
    });
  });

  describe('formatDate', () => {
    it('formats date string', () => {
      const result = formatDate('2026-03-15');
      expect(result).toBe('Mar 15, 2026');
    });
  });

  describe('todayString', () => {
    it('returns today in yyyy-MM-dd format', () => {
      expect(todayString()).toBe(today);
    });
  });
});
