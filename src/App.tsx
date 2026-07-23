import React from 'react';
import { GameProvider } from './context/GameContext';
import { useGame } from './hooks/useGame';
import { GameSetup } from './components/GameSetup';
import { CategorySelectionStage } from './components/CategorySelectionStage';
import { QuestionStage } from './components/QuestionStage';

const GameContent: React.FC = () => {
  const { stage, activePlayer, activeCategory, resetGame } = useGame();

  if (stage === 'config') {
    return <GameSetup />;
  }

  if (stage === 'category_select') {
    return <CategorySelectionStage />;
  }

  if (stage === 'question') {
    return <QuestionStage />;
  }

  // Placeholder for subsequent phase (game_over)
  return (
    <div className="flex min-h-screen flex-col items-center justify-center space-y-6 p-6 text-center">
      <div className="max-w-lg space-y-4 rounded-2xl border border-slate-700 bg-slate-800/80 p-8 shadow-2xl">
        <h2 className="text-2xl font-bold text-indigo-400">
          Partida En Curso (Fase {stage})
        </h2>
        <p className="text-slate-300">
          Turno de:{' '}
          <span className="font-extrabold text-amber-300">
            {activePlayer?.name}
          </span>{' '}
          ({activePlayer?.age} años)
        </p>
        {activeCategory && (
          <p className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300">
            Categoría: {activeCategory}
          </p>
        )}
        <div className="flex justify-center gap-3 border-t border-slate-700 pt-4">
          <button
            onClick={resetGame}
            className="rounded-xl bg-slate-700 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-600"
          >
            Volver a Configuración
          </button>
        </div>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
};

export default App;
