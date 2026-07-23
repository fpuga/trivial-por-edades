import { describe, it, expect } from 'vitest';
import {
  getQuestionsForAge,
  getQuestionsForPlayerTurn,
  allQuestions,
} from './index';

describe('Question Registry & Age Filtering', () => {
  it('contains questions in total', () => {
    expect(allQuestions.length).toBeGreaterThan(400);
  });

  it('filters questions for 8-year-old player', () => {
    const kidsQs = getQuestionsForAge(8);
    expect(kidsQs.length).toBeGreaterThan(300);
    kidsQs.forEach((q) => {
      expect(q.minAge).toBeLessThanOrEqual(8);
      expect(q.maxAge).toBeGreaterThanOrEqual(8);
    });
  });

  it('filters questions for an adult (18+)', () => {
    const adultQs = getQuestionsForAge(18);
    expect(adultQs.length).toBeGreaterThan(0);
    adultQs.forEach((q) => {
      expect(q.minAge).toBeLessThanOrEqual(18);
      expect(q.maxAge).toBeGreaterThanOrEqual(18);
    });
  });

  it('filters by category and player age on player turn', () => {
    const cienciaQs = getQuestionsForPlayerTurn(8, 'ciencia');
    expect(cienciaQs.length).toBeGreaterThan(0);
    cienciaQs.forEach((q) => {
      expect(q.category).toBe('ciencia');
      expect(q.minAge).toBeLessThanOrEqual(8);
    });
  });
});
