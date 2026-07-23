import React from 'react';
import { GameProvider } from './context/GameContext';
import { useGame } from './hooks/useGame';
import { GameSetup } from './components/GameSetup';
import { CategorySelectionStage } from './components/CategorySelectionStage';
import { QuestionStage } from './components/QuestionStage';
import { GameOverStage } from './components/GameOverStage';

const GameContent: React.FC = () => {
  const { stage } = useGame();

  if (stage === 'config') {
    return <GameSetup />;
  }

  if (stage === 'category_select') {
    return <CategorySelectionStage />;
  }

  if (stage === 'question') {
    return <QuestionStage />;
  }

  if (stage === 'game_over') {
    return <GameOverStage />;
  }

  return <GameSetup />;
};

export const App: React.FC = () => {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
};

export default App;
