import { describe, it, expect } from 'vitest';
import {
  calculateCategoryWeights,
  selectWeightedRandomCategory,
  ROULETTE_WEIGHT_CONFIG,
} from './rouletteWeights';
import type { Player } from '../types/game';

describe('Roulette Weighting & Anti-Loop Algorithm', () => {
  const dummyPlayer: Player = {
    id: 'p1',
    name: 'Marcos',
    age: 8,
    avatarId: 'lion',
    color: '#3b82f6',
    score: 0,
    wedges: ['ciencia', 'geografia'], // Has ciencia and geografia, missing 4 others
    wildcards: { fiftyFifty: true, extraTime: true, secondChance: true },
    streak: 0,
  };

  it('boosts missing wedges by 2.0x multiplier', () => {
    const weights = calculateCategoryWeights(dummyPlayer, []);

    // ciencia (owned) -> 1.0
    expect(weights['ciencia']).toBe(1.0);
    // historia (missing) -> 1.0 * 2.0 = 2.0
    expect(weights['historia']).toBe(
      ROULETTE_WEIGHT_CONFIG.PENDING_WEDGE_WEIGHT_MULTIPLIER
    );
  });

  it('applies penalties for recent category history to prevent A-B-A-B loops', () => {
    // History: t-2 is geografia, t-1 is ciencia
    const weights = calculateCategoryWeights(dummyPlayer, [
      'geografia',
      'ciencia',
    ]);

    // ciencia (t-1 penalty 0.25x) -> 1.0 * 0.25 = 0.25
    expect(weights['ciencia']).toBe(0.25);

    // geografia (t-2 penalty 0.50x) -> 1.0 * 0.50 = 0.50
    expect(weights['geografia']).toBe(0.5);

    // historia (missing wedge, no penalty) -> 1.0 * 2.0 = 2.0
    expect(weights['historia']).toBe(2.0);
  });

  it('selects a valid category from weighted selection', () => {
    const weights = calculateCategoryWeights(dummyPlayer, []);
    const category = selectWeightedRandomCategory(weights);
    expect(category).toBeDefined();
    expect([
      'ciencia',
      'geografia',
      'historia',
      'arte',
      'deportes',
      'entretenimiento',
    ]).toContain(category);
  });
});
