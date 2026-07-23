import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { GameProvider } from '../context/GameContext';
import { GameSetup } from './GameSetup';

describe('GameSetup Component', () => {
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

  it('allows editing a player name and details', () => {
    render(
      <GameProvider>
        <GameSetup />
      </GameProvider>
    );

    const editBtns = screen.getAllByTitle('Editar jugador');
    expect(editBtns.length).toBeGreaterThan(0);

    fireEvent.click(editBtns[0]);
    expect(screen.getByText('Editar Jugador')).toBeInTheDocument();

    const nameInput = screen.getByPlaceholderText('Ej. Carmen');
    fireEvent.change(nameInput, { target: { value: 'Marcos Editado' } });

    const saveBtn = screen.getByRole('button', { name: 'Guardar Cambios' });
    fireEvent.click(saveBtn);

    expect(screen.getByText('Marcos Editado')).toBeInTheDocument();
  });
});
