import type { CategoryId } from '../types/question';
import type { Player } from '../types/game';
import { CATEGORY_LIST } from './categories';

export const ROULETTE_WEIGHT_CONFIG = {
  // Multiplier for categories the player has NOT collected yet (default 2.0x)
  PENDING_WEDGE_WEIGHT_MULTIPLIER: 2.0,

  // Penalty multiplier for category drawn in the immediate last turn (t-1)
  RECENT_CATEGORY_PENALTY_1ST: 0.25,

  // Penalty multiplier for category drawn 2 turns ago (t-2)
  RECENT_CATEGORY_PENALTY_2ND: 0.5,

  // Base weight for categories
  BASE_CATEGORY_WEIGHT: 1.0,
};

export interface WeightedCategory {
  categoryId: CategoryId;
  weight: number;
  probability: number;
}

/**
 * Calculates weighted selection probability for each category based on player's missing wedges
 * and global recent category history (to prevent A-B-A-B loops).
 */
export function calculateCategoryWeights(
  player: Player | null,
  recentHistory: CategoryId[] = []
): Record<CategoryId, number> {
  const weights = {} as Record<CategoryId, number>;

  const last1 = recentHistory[recentHistory.length - 1];
  const last2 = recentHistory[recentHistory.length - 2];

  CATEGORY_LIST.forEach((cat) => {
    let weight = ROULETTE_WEIGHT_CONFIG.BASE_CATEGORY_WEIGHT;

    // 1. Boost if category wedge is missing
    if (player && !player.wedges.includes(cat.id)) {
      weight *= ROULETTE_WEIGHT_CONFIG.PENDING_WEDGE_WEIGHT_MULTIPLIER;
    }

    // 2. Penalize if drawn in recent history (t-1 or t-2) to avoid A-B-A-B loops
    if (cat.id === last1) {
      weight *= ROULETTE_WEIGHT_CONFIG.RECENT_CATEGORY_PENALTY_1ST;
    } else if (cat.id === last2) {
      weight *= ROULETTE_WEIGHT_CONFIG.RECENT_CATEGORY_PENALTY_2ND;
    }

    weights[cat.id] = weight;
  });

  return weights;
}

/**
 * Selects a category randomly according to weighted probabilities.
 */
export function selectWeightedRandomCategory(
  weights: Record<CategoryId, number>
): CategoryId {
  const categories = Object.keys(weights) as CategoryId[];
  const totalWeight = categories.reduce((sum, cat) => sum + weights[cat], 0);

  let randomVal = Math.random() * totalWeight;

  for (const cat of categories) {
    randomVal -= weights[cat];
    if (randomVal <= 0) {
      return cat;
    }
  }

  return categories[0];
}
