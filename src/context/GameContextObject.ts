import { createContext } from 'react';
import type {
  Player,
  GameSettings,
  GameStage,
  VisualTheme,
} from '../types/game';
import type { Question, CategoryId } from '../types/question';

export interface GameContextType {
  stage: GameStage;
  settings: GameSettings;
  players: Player[];
  activePlayerIndex: number;
  activePlayer: Player | null;
  currentRound: number;
  activeCategory: CategoryId | null;
  activeQuestion: Question | null;
  winner: Player | null;
  usedQuestionIds: string[];
  recentCategoryHistory: CategoryId[];
  setTheme: (theme: VisualTheme) => void;
  updateSettings: (newSettings: Partial<GameSettings>) => void;
  addPlayer: (
    name: string,
    age: number,
    avatarId: string,
    color: string
  ) => void;
  removePlayer: (id: string) => void;
  updatePlayer: (
    id: string,
    name: string,
    age: number,
    avatarId: string,
    color: string
  ) => void;
  startGame: () => boolean;
  selectCategory: (category: CategoryId) => void;
  consumeWildcard: (
    wildcardType: 'fiftyFifty' | 'extraTime' | 'secondChance'
  ) => void;
  recordAnswer: (isCorrect: boolean, category: CategoryId) => void;
  nextTurn: () => void;
  resetGame: () => void;
}

export const GameContext = createContext<GameContextType | undefined>(
  undefined
);
