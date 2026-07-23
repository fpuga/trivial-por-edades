import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { GameProvider } from '../context/GameContext';
import { GameSetup } from './GameSetup';

describe('GameSetup Component (Phase 1)', () => {
  it('renders heading and theme selector', () => {
    render(
      <GameProvider>
        <GameSetup />
      </GameProvider>
    );

    expect(screen.getByText('Trivial por Edades')).toBeInTheDocument();
    expect(screen.getByText('Neón Oscuro')).toBeInTheDocument();
    expect(screen.getByText('Claro Educativo')).toBeInTheDocument();
    expect(screen.getByText('Tablero Retro')).toBeInTheDocument();
  });

  it('renders initial players and rule options', () => {
    render(
      <GameProvider>
        <GameSetup />
      </GameProvider>
    );

    expect(screen.getByText('Marcos')).toBeInTheDocument();
    expect(screen.getByText('Papá')).toBeInTheDocument();
    expect(screen.getByText('¡Empezar Partida!')).toBeInTheDocument();
  });

  it('allows clicking theme buttons', () => {
    render(
      <GameProvider>
        <GameSetup />
      </GameProvider>
    );

    const lightThemeBtn = screen.getByText('Claro Educativo');
    fireEvent.click(lightThemeBtn);
    expect(document.documentElement.classList.contains('theme-light')).toBe(
      true
    );
  });
});
