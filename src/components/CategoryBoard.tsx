import React from 'react';
import { CATEGORY_LIST } from '../data/categories';
import type { CategoryId } from '../types/question';
import type { Player } from '../types/game';

interface CategoryBoardProps {
  activePlayer: Player;
  onSelectCategory?: (category: CategoryId) => void;
  interactive?: boolean;
}

export const CategoryBoard: React.FC<CategoryBoardProps> = ({
  activePlayer,
  onSelectCategory,
  interactive = false,
}) => {
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold tracking-wider text-slate-300 uppercase">
          Insignias de {activePlayer.name} ({activePlayer.wedges.length}/6)
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {CATEGORY_LIST.map((cat) => {
          const hasWedge = activePlayer.wedges.includes(cat.id);
          return (
            <button
              key={cat.id}
              disabled={!interactive}
              onClick={() =>
                interactive && onSelectCategory && onSelectCategory(cat.id)
              }
              style={{
                borderColor: cat.color,
                backgroundColor: hasWedge ? `${cat.color}25` : undefined,
              }}
              className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                interactive
                  ? 'cursor-pointer shadow-md hover:scale-[1.03] active:scale-95'
                  : 'cursor-default'
              } ${hasWedge ? 'ring-2 shadow-amber-400/20 ring-amber-400/80' : 'bg-slate-900/40 opacity-75'}`}
            >
              <div
                style={{ backgroundColor: cat.color }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl text-white shadow-md"
              >
                {cat.icon}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-100 sm:text-sm">
                  {cat.name}
                </p>
                <p className="text-[10px] font-medium text-slate-400">
                  {hasWedge ? '⭐ Consolidado' : 'Pendiente'}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
