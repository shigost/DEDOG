export interface LevelData {
  id: number;
  name: string;
  description: string;
  theme: 'grassland' | 'beach' | 'office' | 'themepark' | 'dream';
  levelType: 'normal' | 'dream';
  obstacles: Obstacle[];
  startPositions: {
    avocado: { x: number; y: number };
    banana: { x: number; y: number };
    violet: { x: number; y: number };
  };
  difficulty: number;
  violetSpeed: number;
  violetDistractionChance: number;
}

export interface Obstacle {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'platform' | 'tree' | 'rock' | 'barrier';
}

export function generateLevel(levelNumber: number): LevelData {
  const difficulty = Math.min(levelNumber, 10);
  const seed = levelNumber * 12345;
  
  // Simple seeded random
  let randomSeed = seed;
  const seededRandom = () => {
    randomSeed = (randomSeed * 9301 + 49297) % 233280;
    return randomSeed / 233280;
  };

  // Check if this is a dream level (every 7th level)
  const isDreamLevel = levelNumber % 7 === 0;

  // Determine theme based on level number
  let theme: 'grassland' | 'beach' | 'office' | 'themepark' | 'dream';
  let levelType: 'normal' | 'dream';
  
  if (isDreamLevel) {
    theme = 'dream';
    levelType = 'dream';
  } else if (levelNumber % 5 === 0) {
    theme = 'office'; // Every 5th level is office
    levelType = 'normal';
  } else if (levelNumber % 4 === 0) {
    theme = 'themepark'; // Every 4th level is theme park
    levelType = 'normal';
  } else if (levelNumber % 3 === 0) {
    theme = 'beach'; // Every 3rd level is beach
    levelType = 'normal';
  } else {
    theme = 'grassland';
    levelType = 'normal';
  }

  const obstacles: Obstacle[] = [];
  const obstacleCount = 3 + Math.floor(difficulty / 2);

  for (let i = 0; i < obstacleCount; i++) {
    const rand = seededRandom();
    let type: 'platform' | 'tree' | 'rock' | 'barrier';
    
    // Include barriers in some levels
    if (rand > 0.7 && difficulty >= 3) {
      type = 'barrier';
    } else if (rand > 0.55) {
      type = 'platform';
    } else if (rand > 0.35) {
      type = 'tree';
    } else {
      type = 'rock';
    }
    
    // Position obstacles appropriately
    // GROUND_Y is dynamic: GAME_HEIGHT - 200
    // For typical screens: 720 - 200 = 520, 1080 - 200 = 880, etc.
    // We'll use window height to calculate proper positions
    const GAME_HEIGHT = typeof window !== 'undefined' ? window.innerHeight : 720;
    const GROUND_Y = GAME_HEIGHT - 200;
    
    // Characters can jump about 150-200 pixels high
    // Platforms should be between y: GROUND_Y - 200 to GROUND_Y - 100 to be jumpable
    // Rocks, trees, and barriers should sit ON the ground
    
    let obstacleY: number;
    let obstacleHeight: number;
    
    if (type === 'platform') {
      // Floating platforms in the air - positioned relative to ground
      const minY = GROUND_Y - 220;
      const maxY = GROUND_Y - 100;
      obstacleY = minY + seededRandom() * (maxY - minY);
      obstacleHeight = 20;
    } else if (type === 'rock') {
      // Rocks sit on ground
      // Rock height is approximately 50px
      obstacleHeight = 50;
      obstacleY = GROUND_Y - obstacleHeight;
    } else if (type === 'tree') {
      // Trees sit on ground
      // Tree height is approximately 300px (120 * 2.5)
      obstacleHeight = 300;
      obstacleY = GROUND_Y - obstacleHeight;
    } else { // barrier
      // Barriers sit on ground
      obstacleHeight = 70;
      obstacleY = GROUND_Y - obstacleHeight;
    }
    
    obstacles.push({
      id: `obstacle-${i}`,
      x: 150 + seededRandom() * 900,
      y: obstacleY,
      width: type === 'platform' ? 120 + seededRandom() * 80 : type === 'barrier' ? 80 : 60,
      height: obstacleHeight,
      type,
    });
  }

  return {
    id: levelNumber,
    name: `Level ${levelNumber}: ${getLevelName(levelNumber, theme)}`,
    description: getLevelDescription(levelNumber, theme),
    theme,
    levelType,
    obstacles,
    startPositions: {
      avocado: { x: 100, y: 0 },
      banana: { x: 200, y: 0 },
      violet: { x: 900 + seededRandom() * 100, y: 0 },
    },
    difficulty,
    violetSpeed: 2 + difficulty * 0.3,
    violetDistractionChance: Math.max(0.1, 0.4 - difficulty * 0.03),
  };
}

function getLevelName(level: number, theme: string): string {
  const grasslandNames = [
    'The First Encounter',
    'Morning Chaos',
    'Park Pandemonium',
    'The Great Escape',
    'Briefcase Defense',
  ];
  
  const beachNames = [
    'Beach Day Disaster',
    'Surf & Turf Trouble',
    'Sandy Chase',
    'Boardwalk Panic',
    'Coastal Crisis',
  ];
  
  const officeNames = [
    'Orange County Office',
    'Law Firm Lockdown',
    'Courtroom Chaos',
    'Legal Brief Battle',
    'Conference Room Calamity',
  ];
  
  const themeParkNames = [
    'Magical Kingdom Mayhem',
    'Roller Coaster Rush',
    'Castle Chase',
    'Fantasy Land Frenzy',
    'Main Street Madness',
  ];
  
  const dreamNames = [
    'Sweet Dreams Standoff',
    'Avocado\'s Nightmare',
    'Dreamland Duel',
    'The Pit Shooter',
    'Astral Avoidance',
  ];
  
  let names: string[];
  if (theme === 'dream') {
    names = dreamNames;
  } else if (theme === 'beach') {
    names = beachNames;
  } else if (theme === 'office') {
    names = officeNames;
  } else if (theme === 'themepark') {
    names = themeParkNames;
  } else {
    names = grasslandNames;
  }
  
  const index = Math.floor((level - 1) / 3) % names.length;
  return names[index] || `Challenge ${level}`;
}

function getLevelDescription(level: number, theme: string): string {
  const grasslandDescs = [
    'Violet Violator has found Abogado! Can he avoid her enthusiastic greetings?',
    'It\'s early, and Violet Violator is full of energy. Abogado just wants coffee.',
    'A walk in the park seemed safe... but Violet Violator has other plans.',
    'Abogado must use all his skills to maintain a dog-free zone.',
    'Deploy strategic barriers and focus on work. Ignore the puppy eyes!',
  ];
  
  const beachDescs = [
    'Even at the beach, there\'s no escape from Violet Violator\'s love!',
    'The waves can\'t wash away the wag attacks!',
    'Sand, surf, and slobbery kisses await!',
    'Violet Violator loves beach day as much as she loves Abogado!',
    'Run past the barriers before she catches you!',
  ];
  
  const officeDescs = [
    'Violet Violator followed Abogado to his Orange County office!',
    'This is no place for dogs... but try telling that to Violet Violator!',
    'Abogado needs to reach his office before the wag attacks begin!',
    'Professional environment? Not with Violet Violator around!',
    'Get past the barriers and make it to work on time!',
  ];
  
  const themeParkDescs = [
    'The happiest place on earth... until Violet Violator shows up!',
    'Avoid the wag attacks while navigating this magical kingdom!',
    'Even roller coasters can\'t shake off Violet Violator\'s determination!',
    'Dreams come true, including Violet Violator\'s dream of catching Abogado!',
    'Navigate the theme park before the next wag attack!',
  ];
  
  const dreamDescs = [
    'Enter Abogado\'s dream world! Move freely and shoot avocado pits at Violet!',
    'In this dreamscape, Abogado has the power to fight back with projectiles!',
    'A surreal showdown where gravity doesn\'t apply and pits fly free!',
    'Score points by hitting Violet with spinning avocado pits in 60 seconds!',
    'Float through the dreamland and rack up your highest score!',
  ];
  
  let descriptions: string[];
  if (theme === 'dream') {
    descriptions = dreamDescs;
  } else if (theme === 'beach') {
    descriptions = beachDescs;
  } else if (theme === 'office') {
    descriptions = officeDescs;
  } else if (theme === 'themepark') {
    descriptions = themeParkDescs;
  } else {
    descriptions = grasslandDescs;
  }
  
  const index = Math.floor((level - 1) / 3) % descriptions.length;
  return descriptions[index] || 'Survive and dedog!';
}
