export type CategoryId =
  | 'ciencia'
  | 'historia'
  | 'geografia'
  | 'arte'
  | 'deportes'
  | 'entretenimiento';

export type DifficultyLevel = 'facil' | 'medio' | 'dificil';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  color: string;
  icon: string;
  description: string;
}

export interface Question {
  id: string;
  prompt: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
  category: CategoryId;
  difficulty: DifficultyLevel;
  minAge: number;
  maxAge: number;
  tags?: string[];
}

export interface PlayerProfile {
  name: string;
  age: number;
  preferredDifficulty: DifficultyLevel | 'adaptativo';
}
