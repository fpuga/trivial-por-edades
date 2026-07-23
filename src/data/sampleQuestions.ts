import type { Question } from '../types/question';

export const sampleQuestion: Question = {
  id: 'q1',
  prompt: '¿Cuál es el planeta más grande del Sistema Solar?',
  options: ['Tierra', 'Júpiter', 'Marte', 'Saturno'],
  correctAnswerIndex: 1,
  explanation:
    'Júpiter es un gigante gaseoso tan grande que dentro cabrían más de 1.300 Tierras.',
  category: 'ciencia',
  difficulty: 'facil',
  minAge: 7,
  maxAge: 10,
  tags: ['espacio', 'astronomia'],
};
