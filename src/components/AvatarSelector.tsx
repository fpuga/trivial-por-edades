import React from 'react';
import { AVAILABLE_AVATARS, PLAYER_COLORS } from '../types/game';

interface AvatarSelectorProps {
  selectedAvatarId: string;
  selectedColor: string;
  usedColors?: string[];
  onSelectAvatar: (avatarId: string) => void;
  onSelectColor: (color: string) => void;
}

export const AvatarSelector: React.FC<AvatarSelectorProps> = ({
  selectedAvatarId,
  selectedColor,
  usedColors = [],
  onSelectAvatar,
  onSelectColor,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase">
          Selecciona tu Avatar
        </label>
        <div className="grid grid-cols-4 gap-2">
          {AVAILABLE_AVATARS.map((av) => {
            const isSelected = selectedAvatarId === av.id;
            return (
              <button
                key={av.id}
                type="button"
                onClick={() => onSelectAvatar(av.id)}
                className={`flex transform flex-col items-center justify-center rounded-xl border p-2.5 transition active:scale-95 ${
                  isSelected
                    ? 'scale-105 border-indigo-500 bg-indigo-600/30 shadow-lg ring-2 shadow-indigo-500/20 ring-indigo-400'
                    : 'border-slate-700 bg-slate-800/40 hover:border-slate-500 hover:bg-slate-700/40'
                }`}
              >
                <span className="mb-1 text-2xl">{av.emoji}</span>
                <span className="max-w-full truncate text-[10px] font-medium text-slate-200">
                  {av.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs font-semibold tracking-wider text-slate-300 uppercase">
          Color de Ficha (Único por jugador)
        </label>
        <div className="flex items-center gap-3">
          {PLAYER_COLORS.map((c) => {
            const isSelected = selectedColor === c;
            const isTaken = usedColors.includes(c) && !isSelected;

            return (
              <button
                key={c}
                type="button"
                disabled={isTaken}
                onClick={() => onSelectColor(c)}
                style={{ backgroundColor: c }}
                className={`h-8 w-8 transform rounded-full transition-all ${
                  isTaken
                    ? 'relative cursor-not-allowed opacity-20 grayscale'
                    : isSelected
                      ? 'scale-110 ring-4 ring-white ring-offset-2 ring-offset-slate-900'
                      : 'opacity-80 hover:scale-105 hover:opacity-100'
                }`}
                title={
                  isTaken ? 'Color ya asignado a otro jugador' : `Color ${c}`
                }
              >
                {isTaken && <span className="text-xs text-white">✕</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
