import React, { useState, useEffect, type ReactNode } from 'react';
import type {
  Player,
  GameSettings,
  GameStage,
  VisualTheme,
} from '../types/game';
import { PLAYER_COLORS } from '../types/game';
import type { Question, CategoryId } from '../types/question';
import {
  getQuestionsForPlayerTurn,
  getRandomQuestion,
} from '../data/questions';
import { GameContext } from './GameContextObject';

const defaultSettings: GameSettings = {
  categoryMode: 'ruleta',
  timerSeconds: 30,
  victoryCondition: 'quesitos',
  totalRounds: 10,
  theme: 'dark',
};

const initialPlayers: Player[] = [
  {
    id: 'p1',
    name: 'Marcos',
    age: 8,
    avatarId: 'lion',
    color: PLAYER_COLORS[0], // #3b82f6
    score: 0,
    wedges: [],
    wildcards: { fiftyFifty: true, extraTime: true, secondChance: true },
    streak: 0,
  },
  {
    id: 'p2',
    name: 'Papá',
    age: 35,
    avatarId: 'owl',
    color: PLAYER_COLORS[1], // #ec4899
    score: 0,
    wedges: [],
    wildcards: { fiftyFifty: true, extraTime: true, secondChance: true },
    streak: 0,
  },
];

export const GameProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [settings, setSettings] = useState<GameSettings>(() => {
    const saved = localStorage.getItem('trivial_settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  const [players, setPlayers] = useState<Player[]>(initialPlayers);
  const [stage, setStage] = useState<GameStage>('config');
  const [activePlayerIndex, setActivePlayerIndex] = useState<number>(0);
  const [currentRound, setCurrentRound] = useState<number>(1);
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
  const [activeQuestion, setActiveQuestion] = useState<Question | null>(null);
  const [usedQuestionIds, setUsedQuestionIds] = useState<string[]>([]);
  const [recentCategoryHistory, setRecentCategoryHistory] = useState<
    CategoryId[]
  >([]);
  const [winner, setWinner] = useState<Player | null>(null);

  // Sync theme class to document body / root
  useEffect(() => {
    document.documentElement.classList.remove(
      'theme-dark',
      'theme-light',
      'theme-board'
    );
    document.documentElement.classList.add(`theme-${settings.theme}`);
    localStorage.setItem('trivial_settings', JSON.stringify(settings));
  }, [settings]);

  const setTheme = (theme: VisualTheme) => {
    setSettings((prev) => ({ ...prev, theme }));
  };

  const updateSettings = (newSettings: Partial<GameSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const addPlayer = (
    name: string,
    age: number,
    avatarId: string,
    color: string
  ) => {
    if (players.length >= PLAYER_COLORS.length) return;

    const takenColors = players.map((p) => p.color);
    let finalColor = color;
    if (takenColors.includes(color)) {
      const unusedColor = PLAYER_COLORS.find((c) => !takenColors.includes(c));
      finalColor = unusedColor || PLAYER_COLORS[0];
    }

    const newPlayer: Player = {
      id: `p_${Date.now()}`,
      name: name.trim() || `Jugador ${players.length + 1}`,
      age: Math.max(5, Math.min(99, age)),
      avatarId,
      color: finalColor,
      score: 0,
      wedges: [],
      wildcards: { fiftyFifty: true, extraTime: true, secondChance: true },
      streak: 0,
    };
    setPlayers((prev) => [...prev, newPlayer]);
  };

  const removePlayer = (id: string) => {
    if (players.length <= 1) return;
    setPlayers((prev) => prev.filter((p) => p.id !== id));
  };

  const updatePlayer = (
    id: string,
    name: string,
    age: number,
    avatarId: string,
    color: string
  ) => {
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        return {
          ...p,
          name: name.trim() || p.name,
          age: Math.max(5, Math.min(99, age)),
          avatarId,
          color,
        };
      })
    );
  };

  const startGame = (): boolean => {
    if (players.length === 0) return false;
    setActivePlayerIndex(0);
    setCurrentRound(1);
    setActiveCategory(null);
    setActiveQuestion(null);
    setUsedQuestionIds([]);
    setRecentCategoryHistory([]);
    setWinner(null);
    setStage('category_select');
    return true;
  };

  const selectCategory = (category: CategoryId) => {
    const player = players[activePlayerIndex];
    if (!player) return;

    setActiveCategory(category);
    setRecentCategoryHistory((prev) => [...prev, category].slice(-6));

    const questionsPool = getQuestionsForPlayerTurn(
      player.age,
      category,
      usedQuestionIds
    );
    const pickedQuestion = getRandomQuestion(questionsPool);

    if (pickedQuestion) {
      setActiveQuestion(pickedQuestion);
      setUsedQuestionIds((prev) => [...prev, pickedQuestion.id]);
    } else {
      // Fallback
      const fbId = `fb_${Date.now()}`;
      setActiveQuestion({
        id: fbId,
        prompt: `¿Pregunta especial de ${category}?`,
        options: ['Opción A', 'Opción B', 'Opción C', 'Opción D'],
        correctAnswerIndex: 0,
        explanation: 'Explicación didáctica por defecto.',
        category: category,
        difficulty: 'facil',
        minAge: 6,
        maxAge: 99,
      });
      setUsedQuestionIds((prev) => [...prev, fbId]);
    }
    setStage('question');
  };

  const consumeWildcard = (
    wildcardType: 'fiftyFifty' | 'extraTime' | 'secondChance'
  ) => {
    setPlayers((prev) =>
      prev.map((p, idx) => {
        if (idx !== activePlayerIndex) return p;
        return {
          ...p,
          wildcards: {
            ...p.wildcards,
            [wildcardType]: false,
          },
        };
      })
    );
  };

  const recordAnswer = (isCorrect: boolean, category: CategoryId) => {
    setPlayers((prev) =>
      prev.map((p, idx) => {
        if (idx !== activePlayerIndex) return p;

        if (isCorrect) {
          const newStreak = p.streak + 1;
          const pointsEarned = 100 * (p.streak >= 2 ? 2 : 1);
          const hasWedge = p.wedges.includes(category);
          const newWedges = hasWedge ? p.wedges : [...p.wedges, category];

          return {
            ...p,
            score: p.score + pointsEarned,
            streak: newStreak,
            wedges: newWedges,
          };
        } else {
          return {
            ...p,
            streak: 0,
          };
        }
      })
    );
  };

  const nextTurn = () => {
    // Check if current active player won via Quesitos
    const currentPlayer = players[activePlayerIndex];
    if (
      settings.victoryCondition === 'quesitos' &&
      currentPlayer &&
      currentPlayer.wedges.length >= 6
    ) {
      setWinner(currentPlayer);
      setStage('game_over');
      return;
    }

    let nextIndex = activePlayerIndex + 1;
    let nextRound = currentRound;
    if (nextIndex >= players.length) {
      nextIndex = 0;
      nextRound += 1;
    }

    // Check if total rounds exceeded for Rondas mode
    if (
      settings.victoryCondition === 'rondas' &&
      nextRound > settings.totalRounds
    ) {
      const highestPlayer = [...players].sort((a, b) => b.score - a.score)[0];
      setWinner(highestPlayer);
      setStage('game_over');
      return;
    }

    setActivePlayerIndex(nextIndex);
    setCurrentRound(nextRound);
    setActiveCategory(null);
    setActiveQuestion(null);
    setStage('category_select');
  };

  const resetGame = () => {
    setStage('config');
    setActivePlayerIndex(0);
    setCurrentRound(1);
    setActiveCategory(null);
    setActiveQuestion(null);
    setUsedQuestionIds([]);
    setRecentCategoryHistory([]);
    setWinner(null);
    setPlayers((prev) =>
      prev.map((p) => ({
        ...p,
        score: 0,
        wedges: [],
        wildcards: { fiftyFifty: true, extraTime: true, secondChance: true },
        streak: 0,
      }))
    );
  };

  const activePlayer = players[activePlayerIndex] || null;

  return (
    <GameContext.Provider
      value={{
        stage,
        settings,
        players,
        activePlayerIndex,
        activePlayer,
        currentRound,
        activeCategory,
        activeQuestion,
        usedQuestionIds,
        recentCategoryHistory,
        winner,
        setTheme,
        updateSettings,
        addPlayer,
        removePlayer,
        updatePlayer,
        startGame,
        selectCategory,
        consumeWildcard,
        recordAnswer,
        nextTurn,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};
