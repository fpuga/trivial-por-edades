import React from 'react';
import { Sparkles, Dices, HelpCircle } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { Roulette } from './Roulette';
import { CategoryBoard } from './CategoryBoard';
import { ThemeSelector } from './ThemeSelector';
import { AVAILABLE_AVATARS } from '../types/game';
import { CATEGORY_LIST } from '../data/categories';
import type { CategoryId } from '../types/question';

export const CategorySelectionStage: React.FC = () => {
  const { activePlayer, settings, currentRound, selectCategory, resetGame } =
    useGame();

  if (!activePlayer) return null;

  const avatar =
    AVAILABLE_AVATARS.find((a) => a.id === activePlayer.avatarId) ||
    AVAILABLE_AVATARS[0];

  const handleRandomCategory = () => {
    const randomIndex = Math.floor(Math.random() * CATEGORY_LIST.length);
    selectCategory(CATEGORY_LIST[randomIndex].id as CategoryId);
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 p-4 sm:p-6">
      {/* Top Header */}
      <header className="flex items-center justify-between border-b border-slate-700/60 pb-4">
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-indigo-500/30 bg-indigo-600/20 px-3 py-1 text-xs font-bold text-indigo-300">
            Ronda {currentRound}
          </span>
          <button
            onClick={resetGame}
            className="ml-2 text-xs text-slate-400 underline transition hover:text-slate-200"
          >
            Menú Principal
          </button>
        </div>
        <ThemeSelector />
      </header>

      {/* Active Player Status Banner */}
      <div
        style={{ borderColor: activePlayer.color }}
        className="flex flex-col items-center justify-between gap-4 rounded-2xl border-2 bg-slate-800/70 p-5 shadow-2xl backdrop-blur-md sm:flex-row"
      >
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div
            style={{ backgroundColor: activePlayer.color }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl text-3xl shadow-lg ring-4 ring-white/20"
          >
            {avatar.emoji}
          </div>
          <div>
            <div className="flex items-center justify-center gap-2 sm:justify-start">
              <h2 className="text-2xl font-extrabold text-slate-100">
                {activePlayer.name}
              </h2>
              <span className="rounded-md bg-slate-700 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                {activePlayer.age >= 18
                  ? 'Adulto (18+)'
                  : `${activePlayer.age} años`}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Es tu turno • Consigue los 6 quesitos de colores
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-2.5">
          <Sparkles className="h-5 w-5 text-amber-400" />
          <span className="text-sm font-extrabold text-slate-200">
            {activePlayer.score} Puntos
          </span>
        </div>
      </div>

      {/* Main Selection Area */}
      <div className="space-y-6 rounded-2xl border border-slate-700/80 bg-slate-800/60 p-6 shadow-xl backdrop-blur-md">
        {settings.categoryMode === 'ruleta' && (
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="flex items-center justify-center gap-2 text-lg font-extrabold text-slate-100">
                <span>🎰</span> ¡Gira la ruleta para tu pregunta!
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                La pregunta se adaptará automáticamente al nivel de{' '}
                {activePlayer.name} (
                {activePlayer.age >= 18 ? '18+' : `${activePlayer.age} años`})
              </p>
            </div>
            <Roulette onSelectCategory={selectCategory} />
          </div>
        )}

        {settings.categoryMode === 'libre' && (
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="flex items-center justify-center gap-2 text-lg font-extrabold text-slate-100">
                <HelpCircle className="h-5 w-5 text-indigo-400" /> Elige la
                categoría que deseas jugar
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Haz clic en la categoría que quieres intentar responder
              </p>
            </div>
            <CategoryBoard
              activePlayer={activePlayer}
              onSelectCategory={selectCategory}
              interactive={true}
            />
          </div>
        )}

        {settings.categoryMode === 'aleatorio' && (
          <div className="space-y-6 py-8 text-center">
            <div>
              <h3 className="flex items-center justify-center gap-2 text-xl font-extrabold text-slate-100">
                <Dices className="h-6 w-6 text-amber-400" /> Categoría al Azar
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Pulsa el botón para sacar una categoría misteriosa para{' '}
                {activePlayer.name}
              </p>
            </div>
            <button
              onClick={handleRandomCategory}
              className="inline-flex transform items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-indigo-600 px-8 py-4 text-lg font-extrabold text-white shadow-xl shadow-amber-500/20 transition hover:-translate-y-0.5 hover:from-amber-400 hover:to-indigo-500 active:translate-y-0"
            >
              <Dices className="h-6 w-6" /> ¡Sacar Pregunta Sorpresa!
            </button>
          </div>
        )}
      </div>

      {/* Player Wedges Summary */}
      <CategoryBoard activePlayer={activePlayer} interactive={false} />
    </div>
  );
};
