import { describe, it, expect } from 'vitest';
import {
  calculateNextDueDate,
  shouldCreateNextInstance,
} from '@/lib/recurrence';

describe('recurrence utilities', () => {
  describe('calculateNextDueDate', () => {
    it('adds one day for daily', () => {
      expect(calculateNextDueDate('2026-03-01', 'daily')).toBe('2026-03-02');
    });

    it('adds one week for weekly', () => {
      expect(calculateNextDueDate('2026-03-01', 'weekly')).toBe('2026-03-08');
    });

    it('adds one month for monthly', () => {
      expect(calculateNextDueDate('2026-03-01', 'monthly')).toBe('2026-04-01');
    });

    it('handles month-end correctly', () => {
      expect(calculateNextDueDate('2026-01-31', 'monthly')).toBe('2026-02-28');
    });
  });

  describe('shouldCreateNextInstance', () => {
    it('returns true when no endDate', () => {
      expect(shouldCreateNextInstance('2026-03-01', null)).toBe(true);
    });

    it('returns true when next date is before endDate', () => {
      expect(shouldCreateNextInstance('2026-03-01', '2026-04-01')).toBe(true);
    });

    it('returns true when next date equals endDate', () => {
      expect(shouldCreateNextInstance('2026-03-01', '2026-03-01')).toBe(true);
    });

    it('returns false when next date is after endDate', () => {
      expect(shouldCreateNextInstance('2026-04-01', '2026-03-01')).toBe(false);
    });
  });
});
