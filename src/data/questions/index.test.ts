import { describe, it, expect } from 'vitest';
import {
  getQuestionsForAge,
  getQuestionsForPlayerTurn,
  getRandomQuestion,
  allQuestions,
} from './index';

describe('Question Registry, Deduplication & Randomness', () => {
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

  it('excludes already asked question IDs in the same session', () => {
    const pool1 = getQuestionsForPlayerTurn(8, 'ciencia', []);
    expect(pool1.length).toBeGreaterThan(1);
    const askedId = pool1[0].id;

    const pool2 = getQuestionsForPlayerTurn(8, 'ciencia', [askedId]);
    expect(pool2.some((q) => q.id === askedId)).toBe(false);
  });

  it('getRandomQuestion picks items from pool using Fisher-Yates shuffle', () => {
    const pool = getQuestionsForPlayerTurn(8, 'ciencia', []);
    const q1 = getRandomQuestion(pool);
    expect(q1).not.toBeNull();
    expect(pool).toContainEqual(q1);
  });
});
