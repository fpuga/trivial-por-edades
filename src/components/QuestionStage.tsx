import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  Flame,
  Lightbulb,
} from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { QuestionTimer } from './QuestionTimer';
import { WildcardsBar } from './WildcardsBar';
import { CATEGORIES } from '../data/categories';
import { AVAILABLE_AVATARS } from '../types/game';
import { soundManager } from '../utils/audio';

export const QuestionStage: React.FC = () => {
  const {
    activePlayer,
    activeQuestion,
    activeCategory,
    settings,
    consumeWildcard,
    recordAnswer,
    nextTurn,
  } = useGame();

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [disabledOptions, setDisabledOptions] = useState<number[]>([]);
  const [addedSeconds, setAddedSeconds] = useState<number>(0);
  const [activeSecondChance, setActiveSecondChance] = useState<boolean>(false);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [secondChanceNotice, setSecondChanceNotice] = useState<string | null>(
    null
  );

  if (!activePlayer || !activeQuestion || !activeCategory) return null;

  const avatar =
    AVAILABLE_AVATARS.find((a) => a.id === activePlayer.avatarId) ||
    AVAILABLE_AVATARS[0];
  const categoryInfo = CATEGORIES[activeCategory] || CATEGORIES['ciencia'];

  // Handle 50:50 wildcard
  const handleFiftyFifty = () => {
    if (activePlayer.wildcards.fiftyFifty && disabledOptions.length === 0) {
      consumeWildcard('fiftyFifty');
      const incorrectIndices = activeQuestion.options
        .map((_, idx) => idx)
        .filter((idx) => idx !== activeQuestion.correctAnswerIndex);

      // Randomly pick 2 incorrect to disable
      const shuffled = [...incorrectIndices].sort(() => 0.5 - Math.random());
      setDisabledOptions(shuffled.slice(0, 2));
    }
  };

  // Handle +15s wildcard
  const handleExtraTime = () => {
    if (activePlayer.wildcards.extraTime) {
      consumeWildcard('extraTime');
      setAddedSeconds((prev) => prev + 15);
    }
  };

  // Handle Second Chance wildcard activation
  const handleSecondChance = () => {
    if (activePlayer.wildcards.secondChance && !activeSecondChance) {
      consumeWildcard('secondChance');
      setActiveSecondChance(true);
      setSecondChanceNotice(
        '🛡️ ¡Escudo Activado! Si fallas la primera opción, tendrás otra oportunidad.'
      );
    }
  };

  // Handle Time Out
  const handleTimeOut = () => {
    if (!hasAnswered) {
      setHasAnswered(true);
      setIsCorrect(false);
      soundManager.playWrong();
      recordAnswer(false, activeCategory);
    }
  };

  // Handle Option Click
  const handleOptionClick = (optionIdx: number) => {
    if (hasAnswered || disabledOptions.includes(optionIdx)) return;

    setSelectedOption(optionIdx);

    if (optionIdx === activeQuestion.correctAnswerIndex) {
      // Correct!
      setIsCorrect(true);
      setHasAnswered(true);
      setSecondChanceNotice(null);
      soundManager.playCorrect();
      recordAnswer(true, activeCategory);
    } else {
      // Incorrect!
      if (activeSecondChance) {
        // Escudo saves player once!
        setActiveSecondChance(false);
        setDisabledOptions((prev) => [...prev, optionIdx]);
        setSecondChanceNotice(
          '🛡️ ¡Tu Escudo te ha salvado del fallo! Prueba con otra opción.'
        );
        soundManager.playWrong();
      } else {
        setIsCorrect(false);
        setHasAnswered(true);
        setSecondChanceNotice(null);
        soundManager.playWrong();
        recordAnswer(false, activeCategory);
      }
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 p-4 sm:p-6">
      {/* Turn & Player Header Banner */}
      <div
        style={{ borderColor: activePlayer.color }}
        className="flex items-center justify-between gap-4 rounded-2xl border-2 bg-slate-800/80 p-4 shadow-xl backdrop-blur-md sm:p-5"
      >
        <div className="flex items-center gap-3.5">
          <div
            style={{ backgroundColor: activePlayer.color }}
            className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl shadow-md ring-2 ring-white/20"
          >
            {avatar.emoji}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold text-slate-100">
                {activePlayer.name}
              </span>
              <span className="rounded-md bg-slate-700 px-2 py-0.5 text-xs font-bold text-amber-300">
                {activePlayer.age >= 18
                  ? 'Adulto (18+)'
                  : `${activePlayer.age} años`}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Pregunta adaptada a tu edad
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {activePlayer.streak >= 2 && (
            <div className="flex animate-pulse items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-400">
              <Flame className="h-4 w-4 fill-amber-400" /> Racha{' '}
              {activePlayer.streak}x
            </div>
          )}
          <div
            style={{
              backgroundColor: `${categoryInfo.color}25`,
              borderColor: categoryInfo.color,
            }}
            className="flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold text-slate-100"
          >
            <span>{categoryInfo.icon}</span>
            <span>{categoryInfo.name}</span>
          </div>
        </div>
      </div>

      {/* Timer Bar */}
      {!hasAnswered && settings.timerSeconds > 0 && (
        <QuestionTimer
          initialSeconds={settings.timerSeconds}
          addedSeconds={addedSeconds}
          onTimeOut={handleTimeOut}
          isPaused={hasAnswered}
        />
      )}

      {/* Wildcards Bar */}
      {!hasAnswered && (
        <WildcardsBar
          wildcards={activePlayer.wildcards}
          onUseFiftyFifty={handleFiftyFifty}
          onUseExtraTime={handleExtraTime}
          onUseSecondChance={handleSecondChance}
          disabled={hasAnswered}
          activeSecondChance={activeSecondChance}
          timerDisabled={settings.timerSeconds === 0}
        />
      )}

      {/* Second Chance Notice Banner */}
      {secondChanceNotice && (
        <div className="animate-bounce rounded-xl border border-emerald-500/40 bg-emerald-500/20 p-3 text-center text-xs font-bold text-emerald-300">
          {secondChanceNotice}
        </div>
      )}

      {/* Question Prompt & Choices Card */}
      <main className="space-y-6 rounded-2xl border border-slate-700/80 bg-slate-800/70 p-6 shadow-2xl backdrop-blur-md">
        <div className="space-y-2">
          <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
            Pregunta de {categoryInfo.name}
          </span>
          <h2 className="text-xl leading-snug font-extrabold text-slate-100 sm:text-2xl">
            {activeQuestion.prompt}
          </h2>
        </div>

        {/* 4 Answer Options */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {activeQuestion.options.map((option, idx) => {
            const isDisabled = disabledOptions.includes(idx);
            const isSelected = selectedOption === idx;
            const isCorrectOption = idx === activeQuestion.correctAnswerIndex;

            let buttonStyle =
              'bg-slate-700/50 hover:bg-indigo-600/30 border-slate-600 hover:border-indigo-500/50 text-slate-100';

            if (hasAnswered) {
              if (isCorrectOption) {
                buttonStyle =
                  'bg-emerald-600/40 border-emerald-500 text-emerald-200 font-extrabold shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-400';
              } else if (isSelected && !isCorrect) {
                buttonStyle =
                  'bg-red-600/40 border-red-500 text-red-200 font-bold';
              } else {
                buttonStyle =
                  'bg-slate-900/30 border-slate-800 text-slate-500 opacity-50';
              }
            } else if (isDisabled) {
              buttonStyle =
                'bg-slate-900/30 border-slate-800 text-slate-600 cursor-not-allowed opacity-30';
            }

            return (
              <button
                key={option}
                disabled={hasAnswered || isDisabled}
                onClick={() => handleOptionClick(idx)}
                className={`flex w-full items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition duration-200 sm:text-base ${buttonStyle}`}
              >
                <span>{option}</span>
                {hasAnswered && isCorrectOption && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                )}
                {hasAnswered && isSelected && !isCorrect && (
                  <XCircle className="h-5 w-5 shrink-0 text-red-400" />
                )}
              </button>
            );
          })}
        </div>
      </main>

      {/* Educational Feedback Card (explanation) */}
      {hasAnswered && (
        <div className="animate-fade-in space-y-4 rounded-2xl border border-slate-700 bg-slate-800/90 p-6 shadow-2xl">
          <div className="flex items-center gap-3">
            {isCorrect ? (
              <div className="rounded-2xl bg-emerald-500/20 p-3 text-emerald-400">
                <Sparkles className="h-6 w-6 animate-spin" />
              </div>
            ) : (
              <div className="rounded-2xl bg-red-500/20 p-3 text-red-400">
                <XCircle className="h-6 w-6" />
              </div>
            )}
            <div>
              <h3
                className={`text-lg font-extrabold ${isCorrect ? 'text-emerald-400' : 'text-red-400'}`}
              >
                {isCorrect ? '¡Correcto! ¡Enhorabuena!' : '¡Buen intento!'}
              </h3>
              <p className="text-xs text-slate-400">
                Respuesta correcta:{' '}
                <span className="font-bold text-slate-200">
                  {activeQuestion.options[activeQuestion.correctAnswerIndex]}
                </span>
              </p>
            </div>
          </div>

          {/* Educational Fun Fact (explanation) */}
          {activeQuestion.explanation && (
            <div className="flex items-start gap-3 rounded-xl border border-indigo-500/30 bg-slate-900/80 p-4 text-xs text-slate-300 sm:text-sm">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
              <div>
                <span className="mb-0.5 block font-bold text-indigo-300">
                  ¿Sabías que...?
                </span>
                <p>{activeQuestion.explanation}</p>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              onClick={nextTurn}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:from-indigo-500 hover:to-emerald-500"
            >
              ¡Siguiente Turno! <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
