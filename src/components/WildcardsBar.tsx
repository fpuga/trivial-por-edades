import React from 'react';
import { Scissors, Clock, Shield } from 'lucide-react';
import type { PlayerWildcards } from '../types/game';

interface WildcardsBarProps {
  wildcards: PlayerWildcards;
  onUseFiftyFifty: () => void;
  onUseExtraTime: () => void;
  onUseSecondChance: () => void;
  disabled?: boolean;
  activeSecondChance?: boolean;
  timerDisabled?: boolean;
}

export const WildcardsBar: React.FC<WildcardsBarProps> = ({
  wildcards,
  onUseFiftyFifty,
  onUseExtraTime,
  onUseSecondChance,
  disabled = false,
  activeSecondChance = false,
  timerDisabled = false,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/60 p-3">
      <span className="pl-1 text-xs font-bold tracking-wider text-slate-400 uppercase">
        Comodines disponibles:
      </span>

      <div className="flex items-center gap-2">
        {/* 50:50 */}
        <button
          onClick={onUseFiftyFifty}
          disabled={disabled || !wildcards.fiftyFifty}
          className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
            !wildcards.fiftyFifty
              ? 'cursor-not-allowed border border-slate-700 bg-slate-800 text-slate-600 opacity-50'
              : 'border border-indigo-500/50 bg-indigo-600/30 text-indigo-300 shadow-md hover:scale-105 hover:bg-indigo-600/50 active:scale-95'
          }`}
          title="Elimina 2 respuestas incorrectas"
        >
          <Scissors className="h-3.5 w-3.5" /> 50:50
        </button>

        {/* +15s Extra Time */}
        <button
          onClick={onUseExtraTime}
          disabled={disabled || !wildcards.extraTime || timerDisabled}
          className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
            !wildcards.extraTime || timerDisabled
              ? 'cursor-not-allowed border border-slate-700 bg-slate-800 text-slate-600 opacity-50'
              : 'border border-amber-500/50 bg-amber-600/30 text-amber-300 shadow-md hover:scale-105 hover:bg-amber-600/50 active:scale-95'
          }`}
          title="Añade +15 segundos extra"
        >
          <Clock className="h-3.5 w-3.5" /> +15s
        </button>

        {/* Second Chance */}
        <button
          onClick={onUseSecondChance}
          disabled={disabled || !wildcards.secondChance || activeSecondChance}
          className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
            activeSecondChance
              ? 'animate-pulse bg-emerald-500 text-white ring-2 ring-emerald-400'
              : !wildcards.secondChance
                ? 'cursor-not-allowed border border-slate-700 bg-slate-800 text-slate-600 opacity-50'
                : 'border border-emerald-500/50 bg-emerald-600/30 text-emerald-300 shadow-md hover:scale-105 hover:bg-emerald-600/50 active:scale-95'
          }`}
          title="Permite fallar una vez y probar otra respuesta"
        >
          <Shield className="h-3.5 w-3.5" />{' '}
          {activeSecondChance ? 'Escudo Activo' : 'Escudo'}
        </button>
      </div>
    </div>
  );
};
