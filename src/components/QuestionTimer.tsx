import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

interface QuestionTimerProps {
  initialSeconds: number;
  addedSeconds?: number;
  onTimeOut: () => void;
  isPaused?: boolean;
}

export const QuestionTimer: React.FC<QuestionTimerProps> = ({
  initialSeconds,
  addedSeconds = 0,
  onTimeOut,
  isPaused = false,
}) => {
  const totalSeconds = initialSeconds + addedSeconds;
  const [timeLeft, setTimeLeft] = useState<number>(totalSeconds);

  useEffect(() => {
    if (initialSeconds <= 0 || isPaused || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [initialSeconds, isPaused, timeLeft, onTimeOut]);

  if (initialSeconds <= 0) return null;

  const percentage = Math.max(
    0,
    Math.min(100, (timeLeft / totalSeconds) * 100)
  );
  const isUrgent = timeLeft <= 5;

  return (
    <div className="w-full space-y-1.5">
      <div className="flex items-center justify-between text-xs font-bold">
        <span className="flex items-center gap-1 text-slate-300">
          <Clock
            className={`h-4 w-4 ${isUrgent ? 'animate-pulse text-red-400' : 'text-amber-400'}`}
          />
          Tiempo restante
        </span>
        <span
          className={`rounded-md px-2 py-0.5 font-mono text-sm ${isUrgent ? 'animate-bounce bg-red-500/20 font-extrabold text-red-400' : 'text-slate-200'}`}
        >
          {timeLeft}s
        </span>
      </div>

      <div className="h-3 w-full overflow-hidden rounded-full border border-slate-700/80 bg-slate-900/80 p-0.5">
        <div
          style={{ width: `${percentage}%` }}
          className={`h-full rounded-full transition-all duration-1000 ${
            isUrgent
              ? 'bg-gradient-to-r from-red-500 to-orange-500 shadow-lg shadow-red-500/50'
              : 'bg-gradient-to-r from-amber-400 to-emerald-400'
          }`}
        />
      </div>
    </div>
  );
};
