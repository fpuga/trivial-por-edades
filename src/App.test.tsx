import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('Trivial por Edades - Phase 1 Integration', () => {
  it('renders title and player setup screen', () => {
    render(<App />);
    expect(screen.getByText('Trivial por Edades')).toBeInTheDocument();
    expect(screen.getByText('Marcos')).toBeInTheDocument();
    expect(screen.getByText('Papá')).toBeInTheDocument();
  });
});
