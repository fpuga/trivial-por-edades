import type { CategoryId } from './question';

export type VisualTheme = 'dark' | 'light' | 'board';
export type CategorySelectionMode = 'ruleta' | 'libre' | 'aleatorio';
export type TimerMode = 0 | 15 | 30 | 45;
export type VictoryCondition = 'quesitos' | 'rondas';
export type GameStage =
  | 'config'
  | 'category_select'
  | 'question'
  | 'feedback'
  | 'master_question'
  | 'game_over';

export interface AvatarInfo {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export const AVAILABLE_AVATARS: AvatarInfo[] = [
  { id: 'lion', name: 'León', emoji: '🦁', description: 'Rey de la selva' },
  { id: 'owl', name: 'Búho Sabio', emoji: '🦉', description: 'Gran pensador' },
  {
    id: 'astronaut',
    name: 'Astronauta',
    emoji: '🚀',
    description: 'Explorador estelar',
  },
  {
    id: 'dragon',
    name: 'Dragón',
    emoji: '🐲',
    description: 'Luchador valiente',
  },
  { id: 'robot', name: 'Robot', emoji: '🤖', description: 'Super cerebro' },
  {
    id: 'fox',
    name: 'Zorro Astuto',
    emoji: '🦊',
    description: 'Rápido y listo',
  },
  {
    id: 'unicorn',
    name: 'Unicornio',
    emoji: '🦄',
    description: 'Mágico e imaginativo',
  },
  {
    id: 'pirate',
    name: 'Pirata',
    emoji: '🏴‍☠️',
    description: 'Buscador de tesoros',
  },
];

export const PLAYER_COLORS = [
  '#3b82f6', // Blue
  '#ec4899', // Pink
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#8b5cf6', // Purple
  '#ef4444', // Red
];

export interface PlayerWildcards {
  fiftyFifty: boolean;
  extraTime: boolean;
  secondChance: boolean;
}

export interface Player {
  id: string;
  name: string;
  age: number;
  avatarId: string;
  color: string;
  score: number;
  wedges: CategoryId[]; // Collected category badges/wedges
  wildcards: PlayerWildcards;
  streak: number;
}

export interface GameSettings {
  categoryMode: CategorySelectionMode;
  timerSeconds: TimerMode;
  victoryCondition: VictoryCondition;
  totalRounds: number; // For 'rondas' victory condition
  theme: VisualTheme;
}
