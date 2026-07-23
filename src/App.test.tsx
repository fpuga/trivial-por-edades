import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';
import { sampleQuestion } from './data/sampleQuestions';

describe('Trivial por Edades - Scaffolding Initial', () => {
  it('renders welcome heading correctly', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /¡Bienvenido al Trivial por Edades!/i,
      })
    ).toBeInTheDocument();
  });

  it('displays the sample question prompt and options', () => {
    render(<App />);
    expect(screen.getByText(sampleQuestion.prompt)).toBeInTheDocument();
    sampleQuestion.options.forEach((option) => {
      expect(screen.getByText(option)).toBeInTheDocument();
    });
  });

  it('verifies question age classification parameters', () => {
    expect(sampleQuestion.minAge).toBeLessThanOrEqual(8);
    expect(sampleQuestion.maxAge).toBeGreaterThanOrEqual(8);
    expect(sampleQuestion.difficulty).toBe('facil');
    expect(sampleQuestion.category).toBe('ciencia');
  });
});
