import type { CategoryId, CategoryInfo } from '../types/question';

export const CATEGORIES: Record<CategoryId, CategoryInfo> = {
  ciencia: {
    id: 'ciencia',
    name: 'Ciencia y Naturaleza',
    color: '#3b82f6', // Blue
    icon: '🔬',
    description: 'Experimentos, animales, el espacio y la naturaleza',
  },
  historia: {
    id: 'historia',
    name: 'Historia',
    color: '#ef4444', // Red
    icon: '⚔️',
    description: 'Grandes descubrimientos, épocas e inventos',
  },
  geografia: {
    id: 'geografia',
    name: 'Geografía',
    color: '#10b981', // Emerald
    icon: '🗺️',
    description: 'Países, ríos, montañas y el planeta Tierra',
  },
  arte: {
    id: 'arte',
    name: 'Arte y Lengua',
    color: '#8b5cf6', // Purple
    icon: '🎨',
    description: 'Pintura, cuentos, poesía y ortografía',
  },
  deportes: {
    id: 'deportes',
    name: 'Deportes y Ocio',
    color: '#f97316', // Orange
    icon: '⚽',
    description: 'Juegos, deportes, atletas y olimpíadas',
  },
  entretenimiento: {
    id: 'entretenimiento',
    name: 'Entretenimiento',
    color: '#ec4899', // Pink
    icon: '🎬',
    description: 'Cine, música, dibujos animados y videojuegos',
  },
};

export const CATEGORY_LIST: CategoryInfo[] = Object.values(CATEGORIES);
