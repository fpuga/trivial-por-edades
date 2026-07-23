// Auto-generated question datasets index
import kids6to7 from './questions_kids_6_7.json';
import kids8to9 from './questions_kids_8_9.json';
import adults18 from './questions_adults_18.json';
import type { Question, CategoryId } from '../../types/question';

export const allQuestions: Question[] = [
  ...(kids6to7 as Question[]),
  ...(kids8to9 as Question[]),
  ...(adults18 as Question[]),
];

export function getQuestionsForAge(age: number): Question[] {
  return allQuestions.filter((q) => age >= q.minAge && age <= q.maxAge);
}

export function getQuestionsForPlayerTurn(
  age: number,
  category: CategoryId,
  usedIds: string[] = []
): Question[] {
  // 1. Primary pool: exact category, age range, and not asked yet in this session
  let pool = allQuestions.filter(
    (q) =>
      q.category === category &&
      age >= q.minAge &&
      age <= q.maxAge &&
      !usedIds.includes(q.id)
  );

  // 2. Fallback: match category and general age proximity if primary pool exhausted
  if (pool.length === 0) {
    pool = allQuestions.filter(
      (q) =>
        q.category === category &&
        (age >= 18 ? q.minAge >= 8 : Math.abs(q.minAge - age) <= 4) &&
        !usedIds.includes(q.id)
    );
  }

  // 3. Fallback: match category and exclude used
  if (pool.length === 0) {
    pool = allQuestions.filter(
      (q) => q.category === category && !usedIds.includes(q.id)
    );
  }

  // 4. Fallback: match category overall if all questions in category were asked
  if (pool.length === 0) {
    pool = allQuestions.filter((q) => q.category === category);
  }

  return pool;
}

/**
 * Fisher-Yates random question selector to ensure high randomness across games.
 */
export function getRandomQuestion(pool: Question[]): Question | null {
  if (!pool || pool.length === 0) return null;
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy[0];
}
