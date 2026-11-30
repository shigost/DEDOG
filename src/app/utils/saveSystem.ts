export interface SaveData {
  currentLevel: number;
  levelsCompleted: number[];
  totalWagAttacks: number;
  totalBarriersBuilt: number;
  totalDistractions: number;
  bestSurvivalTime: number;
}

const SAVE_KEY = 'dedog_adventure_save';

export function loadGame(): SaveData {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Error loading save:', e);
  }
  
  return {
    currentLevel: 1,
    levelsCompleted: [],
    totalWagAttacks: 0,
    totalBarriersBuilt: 0,
    totalDistractions: 0,
    bestSurvivalTime: 0,
  };
}

export function saveGame(data: SaveData): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving game:', e);
  }
}

export function resetProgress(): void {
  localStorage.removeItem(SAVE_KEY);
}
