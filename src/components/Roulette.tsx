import React, { useState } from 'react';
import { CATEGORY_LIST } from '../data/categories';
import type { CategoryId } from '../types/question';
import { useGame } from '../hooks/useGame';
import {
  calculateCategoryWeights,
  selectWeightedRandomCategory,
} from '../data/rouletteWeights';
import { soundManager } from '../utils/audio';

interface RouletteProps {
  onSelectCategory: (category: CategoryId) => void;
  disabled?: boolean;
}

export const Roulette: React.FC<RouletteProps> = ({
  onSelectCategory,
  disabled = false,
}) => {
  const { activePlayer, recentCategoryHistory } = useGame();
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  const numSlices = CATEGORY_LIST.length;
  const sliceAngle = 360 / numSlices;

  const handleSpin = () => {
    if (spinning || disabled) return;
    setSpinning(true);

    // Play tick sounds during spin
    let tickCount = 0;
    const tickInterval = setInterval(() => {
      soundManager.playSpinTick();
      tickCount++;
      if (tickCount >= 20) {
        clearInterval(tickInterval);
      }
    }, 140);

    // Calculate category weights considering missing wedges (2.0x boost) and recent history penalties
    const weights = calculateCategoryWeights(
      activePlayer,
      recentCategoryHistory
    );
    const targetCategory = selectWeightedRandomCategory(weights);
    const selectedIndex = CATEGORY_LIST.findIndex(
      (c) => c.id === targetCategory
    );

    // Calculate rotation angle so target slice lands at top (0 deg)
    const extraSpins = 5 * 360; // 5 full rotations
    const sliceCenterAngle = selectedIndex * sliceAngle + sliceAngle / 2;
    const finalRotation =
      rotation +
      extraSpins +
      (360 - (rotation % 360)) +
      (360 - sliceCenterAngle);

    setRotation(finalRotation);

    setTimeout(() => {
      clearInterval(tickInterval);
      setSpinning(false);
      onSelectCategory(targetCategory);
    }, 3200);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      {/* Pointer indicator */}
      <div className="relative flex flex-col items-center">
        <div className="z-20 h-0 w-0 animate-bounce border-t-[24px] border-r-[14px] border-l-[14px] border-t-amber-400 border-r-transparent border-l-transparent drop-shadow-md filter" />

        {/* Wheel container */}
        <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-slate-700 bg-slate-900 shadow-2xl sm:h-80 sm:w-80">
          <div
            className="h-full w-full rounded-full transition-transform duration-[3000ms] ease-[cubic-bezier(0.15,0.85,0.35,1.0)]"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full -rotate-90 transform"
            >
              {CATEGORY_LIST.map((cat, idx) => {
                const startAngle = idx * sliceAngle;
                const endAngle = (idx + 1) * sliceAngle;

                // Convert angle to SVG arc coordinates
                const x1 = 50 + 50 * Math.cos((Math.PI * startAngle) / 180);
                const y1 = 50 + 50 * Math.sin((Math.PI * startAngle) / 180);
                const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
                const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);

                const pathData = `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;

                // Icon position angle
                const midAngle = startAngle + sliceAngle / 2;
                const iconX = 50 + 32 * Math.cos((Math.PI * midAngle) / 180);
                const iconY = 50 + 32 * Math.sin((Math.PI * midAngle) / 180);

                return (
                  <g key={cat.id}>
                    <path
                      d={pathData}
                      fill={cat.color}
                      opacity={0.9}
                      stroke="#1e293b"
                      strokeWidth="0.8"
                    />
                    <text
                      x={iconX}
                      y={iconY}
                      fontSize="9"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${midAngle + 90}, ${iconX}, ${iconY})`}
                    >
                      {cat.icon}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Center Hub */}
          <div className="absolute inset-0 z-10 m-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-slate-700 bg-slate-900 shadow-xl sm:h-20 sm:w-20">
            <span className="animate-pulse text-xl sm:text-2xl">🎯</span>
          </div>
        </div>
      </div>

      {/* Spin Button */}
      <button
        onClick={handleSpin}
        disabled={spinning || disabled}
        className={`transform rounded-2xl px-8 py-3.5 text-base font-extrabold text-white shadow-xl transition active:scale-95 sm:text-lg ${
          spinning || disabled
            ? 'cursor-not-allowed bg-slate-700 text-slate-400'
            : 'bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-600 shadow-amber-500/20 hover:-translate-y-0.5 hover:from-amber-400 hover:to-indigo-500'
        }`}
      >
        {spinning ? '¡Girando...!' : '¡Girar Ruleta! 🎲'}
      </button>
    </div>
  );
};
