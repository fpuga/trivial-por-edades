// Auto-generated question datasets index
import kids6to7 from './questions_kids_6_7.json';
import kids8to9 from './questions_kids_8_9.json';
import adults18 from './questions_adults_18.json';
import type { Question } from '../../types/question';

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
  category?: string
): Question[] {
  let pool = getQuestionsForAge(age);
  if (category) {
    pool = pool.filter((q) => q.category === category);
  }
  return pool;
}
