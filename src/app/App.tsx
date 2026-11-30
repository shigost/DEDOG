import { useState, useEffect } from 'react';
import { IntroSequence } from './components/IntroSequence';
import { MainMenu } from './components/MainMenu';
import { GameAdventure } from './components/GameAdventure';
import { GameVersus } from './components/GameVersus';
import { loadGame, saveGame, type SaveData } from './utils/saveSystem';

type GameMode = 'intro' | 'menu' | 'adventure' | 'versus';

export default function App() {
  const [gameMode, setGameMode] = useState<GameMode>('intro');
  const [saveData, setSaveData] = useState<SaveData>(loadGame());

  useEffect(() => {
    // Load save data on mount
    const loaded = loadGame();
    setSaveData(loaded);
  }, []);

  const handleStartAdventure = () => {
    setGameMode('adventure');
  };

  const handleStartVersus = () => {
    setGameMode('versus');
  };

  const handleIntroComplete = () => {
    setGameMode('menu');
  };

  const handleMainMenu = () => {
    setGameMode('menu');
    // Reload save data
    setSaveData(loadGame());
  };

  const handleLevelComplete = (newSaveData: SaveData) => {
    setSaveData(newSaveData);
    saveGame(newSaveData);
  };

  if (gameMode === 'intro') {
    return <IntroSequence onComplete={handleIntroComplete} />;
  }

  if (gameMode === 'adventure') {
    return (
      <GameAdventure
        key={saveData.currentLevel}
        level={saveData.currentLevel}
        saveData={saveData}
        onLevelComplete={handleLevelComplete}
        onMainMenu={handleMainMenu}
      />
    );
  }

  if (gameMode === 'versus') {
    return <GameVersus onMainMenu={handleMainMenu} />;
  }

  return (
    <MainMenu
      onStartAdventure={handleStartAdventure}
      onStartVersus={handleStartVersus}
      currentLevel={saveData.currentLevel}
      saveData={saveData}
    />
  );
}
