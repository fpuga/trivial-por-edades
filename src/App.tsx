import React from 'react';
import { Sparkles, Brain, Award, ShieldCheck } from 'lucide-react';
import { sampleQuestion } from './data/sampleQuestions';

export const App: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 p-6 text-slate-100">
      <header className="mb-8 max-w-2xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-sm font-semibold text-indigo-400">
          <Sparkles className="h-4 w-4 text-indigo-400" />
          <span>Trivial Infantil Adaptativo (Edad Recomendada: 8 años)</span>
        </div>
        <h1 className="mb-3 bg-gradient-to-r from-amber-300 via-pink-400 to-indigo-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          ¡Bienvenido al Trivial por Edades!
        </h1>
        <p className="text-base text-slate-300 sm:text-lg">
          Proyecto inicializado correctamente con Vite, React 19, TypeScript,
          Tailwind v4 y Vitest.
        </p>
      </header>

      <main className="w-full max-w-lg space-y-6 rounded-2xl border border-slate-700 bg-slate-800/80 p-6 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-slate-700 pb-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-600/20 p-2.5 text-indigo-400">
              <Brain className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100">
                Vista Previa de Pregunta
              </h2>
              <p className="text-xs text-slate-400">
                Prueba de Scaffolding Inicial
              </p>
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" /> 8 años (Fácil)
          </span>
        </div>

        <div className="space-y-4">
          <p className="text-lg font-medium text-slate-200">
            {sampleQuestion.prompt}
          </p>

          <div className="grid grid-cols-1 gap-2.5">
            {sampleQuestion.options.map((option, idx) => (
              <button
                key={option}
                className="flex w-full items-center justify-between rounded-xl border border-slate-600 bg-slate-700/50 px-4 py-3 text-left font-medium text-slate-200 transition duration-200 hover:border-indigo-500/50 hover:bg-indigo-600/30"
              >
                <span>{option}</span>
                <span className="text-xs text-slate-500">Opción {idx + 1}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-700 pt-4 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Award className="h-4 w-4 text-amber-400" /> Categoría:{' '}
            {sampleQuestion.category}
          </span>
          <span>
            Rango de edad: {sampleQuestion.minAge} - {sampleQuestion.maxAge}{' '}
            años
          </span>
        </div>
      </main>

      <footer className="mt-8 text-center text-xs text-slate-500">
        Base técnica lista: ESLint + Prettier + Vitest + Playwright
      </footer>
    </div>
  );
};

export default App;
