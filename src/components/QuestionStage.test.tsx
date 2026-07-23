import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { GameProvider } from '../context/GameContext';
import { QuestionStage } from './QuestionStage';
import * as useGameModule from '../hooks/useGame';

describe('QuestionStage Component (Phase 3 & 4)', () => {
  it('renders null if no active question', () => {
    const { container } = render(
      <GameProvider>
        <QuestionStage />
      </GameProvider>
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders question prompt and options when active', () => {
    vi.spyOn(useGameModule, 'useGame').mockReturnValue({
      stage: 'question',
      activePlayer: {
        id: 'p1',
        name: 'Marcos',
        age: 8,
        avatarId: 'lion',
        color: '#3b82f6',
        score: 0,
        wedges: [],
        wildcards: { fiftyFifty: true, extraTime: true, secondChance: true },
        streak: 0,
      },
      activeQuestion: {
        id: 'q_test',
        prompt: '¿Cuál es la capital de España?',
        options: ['Barcelona', 'Madrid', 'Sevilla', 'Valencia'],
        correctAnswerIndex: 1,
        explanation: 'Madrid es la capital de España desde 1561.',
        category: 'geografia',
        difficulty: 'facil',
        minAge: 6,
        maxAge: 99,
      },
      activeCategory: 'geografia',
      settings: {
        categoryMode: 'ruleta',
        timerSeconds: 30,
        victoryCondition: 'quesitos',
        totalRounds: 10,
        theme: 'dark',
      },
      players: [],
      activePlayerIndex: 0,
      currentRound: 1,
      winner: null,
      setTheme: vi.fn(),
      updateSettings: vi.fn(),
      addPlayer: vi.fn(),
      removePlayer: vi.fn(),
      startGame: vi.fn(),
      selectCategory: vi.fn(),
      consumeWildcard: vi.fn(),
      recordAnswer: vi.fn(),
      nextTurn: vi.fn(),
      resetGame: vi.fn(),
    });

    render(<QuestionStage />);

    expect(screen.getByText('Marcos')).toBeInTheDocument();
    expect(
      screen.getByText('¿Cuál es la capital de España?')
    ).toBeInTheDocument();
    expect(screen.getByText('Madrid')).toBeInTheDocument();
    expect(screen.getByText('50:50')).toBeInTheDocument();
  });
});
