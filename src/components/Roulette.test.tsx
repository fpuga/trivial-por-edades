import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { GameProvider } from '../context/GameContext';
import { Roulette } from './Roulette';

describe('Roulette Component (Phase 2)', () => {
  it('renders spin button', () => {
    const handleSelect = vi.fn();
    render(
      <GameProvider>
        <Roulette onSelectCategory={handleSelect} />
      </GameProvider>
    );

    expect(
      screen.getByRole('button', { name: /¡Girar Ruleta!/i })
    ).toBeInTheDocument();
  });

  it('handles spin button click', async () => {
    vi.useFakeTimers();
    const handleSelect = vi.fn();
    render(
      <GameProvider>
        <Roulette onSelectCategory={handleSelect} />
      </GameProvider>
    );

    const btn = screen.getByRole('button', { name: /¡Girar Ruleta!/i });
    fireEvent.click(btn);

    expect(
      screen.getByRole('button', { name: /¡Girando...!/i })
    ).toBeDisabled();

    act(() => {
      vi.advanceTimersByTime(3300);
    });
    expect(handleSelect).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });
});
