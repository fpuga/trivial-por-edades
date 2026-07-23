import React from 'react';
import { Trophy, Award, RotateCcw, Sparkles } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { ThemeSelector } from './ThemeSelector';
import { AVAILABLE_AVATARS } from '../types/game';
import { CATEGORIES } from '../data/categories';
import type { CategoryId } from '../types/question';

export const GameOverStage: React.FC = () => {
  const { players, winner, resetGame } = useGame();

  // Sort players by wedges count then score
  const sortedPlayers = [...players].sort((a, b) => {
    if (b.wedges.length !== a.wedges.length) {
      return b.wedges.length - a.wedges.length;
    }
    return b.score - a.score;
  });

  const actualWinner = winner || sortedPlayers[0];
  const winnerAvatar =
    AVAILABLE_AVATARS.find((a) => a.id === actualWinner?.avatarId) ||
    AVAILABLE_AVATARS[0];

  return (
    <div className="animate-fade-in mx-auto w-full max-w-4xl space-y-8 p-4 sm:p-6">
      {/* Top Bar */}
      <header className="flex items-center justify-between border-b border-slate-700/60 pb-4">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-amber-400" />
          <span className="text-sm font-extrabold text-slate-100">
            Final de la Partida
          </span>
        </div>
        <ThemeSelector />
      </header>

      {/* Winner Hero Banner */}
      <section className="relative space-y-4 overflow-hidden rounded-3xl border-2 border-amber-400/50 bg-gradient-to-b from-amber-500/20 via-slate-800/80 to-slate-900/90 p-8 text-center shadow-2xl backdrop-blur-md">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Trophy className="h-48 w-48 text-amber-400" />
        </div>

        <div className="inline-flex animate-bounce items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/20 px-4 py-1.5 text-xs font-extrabold text-amber-300">
          <Sparkles className="h-4 w-4 text-amber-400" /> ¡Gran Ganador del
          Trivial!
        </div>

        <div className="flex flex-col items-center justify-center space-y-3">
          <div
            style={{ backgroundColor: actualWinner.color }}
            className="flex h-24 w-24 transform items-center justify-center rounded-3xl text-5xl shadow-2xl ring-4 ring-amber-400 ring-offset-4 ring-offset-slate-900 transition hover:scale-105 sm:h-28 sm:w-28 sm:text-6xl"
          >
            {winnerAvatar.emoji}
          </div>

          <h1 className="text-3xl font-black tracking-tight text-slate-100 sm:text-5xl">
            ¡Felicidades, {actualWinner.name}!
          </h1>

          <p className="text-sm font-medium text-slate-300 sm:text-base">
            Demostró ser el maestro supremo del Trivial con{' '}
            <span className="font-extrabold text-amber-300">
              {actualWinner.wedges.length} quesitos
            </span>{' '}
            y{' '}
            <span className="font-extrabold text-indigo-300">
              {actualWinner.score} puntos
            </span>
            .
          </p>
        </div>
      </section>

      {/* Podium & Classification Table */}
      <section className="space-y-6 rounded-2xl border border-slate-700/80 bg-slate-800/60 p-6 shadow-xl backdrop-blur-md">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-100">
          <Award className="h-5 w-5 text-indigo-400" /> Clasificación Final de
          Jugadores
        </h2>

        <div className="space-y-3">
          {sortedPlayers.map((p, idx) => {
            const avatar =
              AVAILABLE_AVATARS.find((a) => a.id === p.avatarId) ||
              AVAILABLE_AVATARS[0];
            const isFirst = idx === 0;

            return (
              <div
                key={p.id}
                style={{ borderColor: isFirst ? '#f59e0b' : undefined }}
                className={`flex flex-col items-center justify-between rounded-xl border p-4 transition sm:flex-row ${
                  isFirst
                    ? 'border-amber-500/80 bg-amber-500/10 shadow-lg ring-1 ring-amber-400/40'
                    : 'border-slate-700/70 bg-slate-900/60'
                }`}
              >
                <div className="mb-3 flex items-center gap-3.5 sm:mb-0">
                  <div className="w-8 text-center text-lg font-black text-amber-400">
                    #{idx + 1}
                  </div>
                  <div
                    style={{ backgroundColor: p.color }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl shadow-md ring-2 ring-white/20"
                  >
                    {avatar.emoji}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-slate-100">
                        {p.name}
                      </span>
                      <span className="rounded-md bg-slate-700 px-2 py-0.5 text-xs font-semibold text-slate-300">
                        {p.age >= 18 ? 'Adulto (18+)' : `${p.age} años`}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">
                      {p.wedges.length} Quesitos conseguidos • {p.score} Puntos
                      totales
                    </p>
                  </div>
                </div>

                {/* Wedges badges */}
                <div className="flex items-center gap-1.5">
                  {(Object.keys(CATEGORIES) as CategoryId[]).map((catId) => {
                    const cat = CATEGORIES[catId];
                    const hasCat = p.wedges.includes(catId);
                    return (
                      <span
                        key={catId}
                        style={{
                          backgroundColor: hasCat ? cat.color : '#334155',
                          opacity: hasCat ? 1 : 0.3,
                        }}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-xs text-white shadow-sm"
                        title={`${cat.name}: ${hasCat ? 'Conseguido' : 'Pendiente'}`}
                      >
                        {cat.icon}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Restart Action */}
      <div className="flex justify-center pt-2">
        <button
          onClick={resetGame}
          className="flex transform items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 px-8 py-4 text-lg font-extrabold text-white shadow-xl shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:from-emerald-400 hover:to-indigo-500 active:translate-y-0"
        >
          <RotateCcw className="h-5 w-5" /> ¡Jugar Otra Partida!
        </button>
      </div>
    </div>
  );
};
