import { describe, it, expect } from 'vitest';
import { validationService } from '@/services/validation.service';

describe('ValidationService', () => {
  describe('validateTask', () => {
    it('accepts a valid task', () => {
      const result = validationService.validateTask({
        title: 'Valid task',
        priority: 'High',
      });
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects empty title', () => {
      const result = validationService.validateTask({ title: '' });
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.field === 'title')).toBe(true);
    });

    it('rejects invalid priority', () => {
      const result = validationService.validateTask({
        title: 'Test',
        priority: 'Invalid' as 'High',
      });
      expect(result.valid).toBe(false);
    });

    it('accepts task with all fields', () => {
      const result = validationService.validateTask({
        title: 'Full task',
        description: 'A description',
        priority: 'Low',
        dueDate: '2026-03-01',
        dueTime: '14:00',
        categoryId: 'cat-1',
        tagIds: ['tag-1'],
      });
      expect(result.valid).toBe(true);
    });
  });

  describe('validateCategory', () => {
    it('accepts a valid category', () => {
      const result = validationService.validateCategory({
        name: 'Work',
        color: '#3B82F6',
      });
      expect(result.valid).toBe(true);
    });

    it('rejects empty name', () => {
      const result = validationService.validateCategory({ name: '' });
      expect(result.valid).toBe(false);
    });

    it('rejects invalid color', () => {
      const result = validationService.validateCategory({
        name: 'Test',
        color: 'not-a-color',
      });
      expect(result.valid).toBe(false);
    });
  });

  describe('validateTag', () => {
    it('accepts a valid tag', () => {
      const result = validationService.validateTag({ name: 'urgent' });
      expect(result.valid).toBe(true);
    });

    it('rejects empty tag name', () => {
      const result = validationService.validateTag({ name: '' });
      expect(result.valid).toBe(false);
    });
  });
});
