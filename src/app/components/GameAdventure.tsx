import { useState, useEffect } from 'react';
import { Character } from './Character';
import { Violet } from './Violet';
import { Barrier } from './Barrier';
import { Cloud, GrassTuft, Tree, Hill, Rock, Bush, PalmTree, Seashell, Wave, SandDune, OfficeBuilding, TrafficCone, Fence, RollingHills, Mountain, ForestTree, WaterChannel, DuffyBoat, Sailboat, BeachUmbrella, ThemeParkCastle, RollerCoaster, FerrisWheel, ThemeParkBalloons, SnackCart, ThemeParkCharacter, TeacupRide, ThemeParkVisitor, GiftShop, Z4Convertible } from './Environment';
import { ParticleEffects, createParticles } from './ParticleEffects';
import { ScreenShake } from './ScreenShake';
import { AchievementPopup } from './AchievementPopup';
import { EnhancedHUD } from './EnhancedHUD';
import { ActionText } from './ActionText';
import { Butterfly, Flower, Bird, Sparkle } from './AnimatedDecorations';
import { generateLevel, type LevelData } from '../utils/levelGenerator';
import { saveGame, type SaveData } from '../utils/saveSystem';
import { GameDream } from './GameDream';

interface Particle {
  id: string;
  x: number;
  y: number;
  type: 'heart' | 'star' | 'dust' | 'sparkle' | 'sweat' | 'exclamation';
  velocityX: number;
  velocityY: number;
  life: number;
  rotation: number;
}

interface Position {
  x: number;
  y: number;
}

interface BarrierObj {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface GameAdventureProps {
  level: number;
  saveData: SaveData;
  onLevelComplete: (newSaveData: SaveData) => void;
  onMainMenu: () => void;
}

export function GameAdventure({ level, saveData, onLevelComplete, onMainMenu }: GameAdventureProps) {
  const [levelData] = useState<LevelData>(() => generateLevel(level));
  
  // If this is a dream level, render the dream component
  if (levelData.levelType === 'dream') {
    const handleDreamComplete = (score: number) => {
      const newSaveData: SaveData = {
        ...saveData,
        currentLevel: Math.max(saveData.currentLevel, level + 1),
        levelsCompleted: [...new Set([...saveData.levelsCompleted, level])],
        totalWagAttacks: saveData.totalWagAttacks,
        totalBarriersBuilt: saveData.totalBarriersBuilt,
        bestSurvivalTime: saveData.bestSurvivalTime,
      };
      saveGame(newSaveData);
      onLevelComplete(newSaveData);
    };
    
    return (
      <GameDream
        onExit={handleDreamComplete}
        onComplete={handleDreamComplete}
        isAdventureMode={true}
      />
    );
  }
  
  // Normal adventure level gameplay below
  const [avocadoPos, setAvocadoPos] = useState<Position>(levelData.startPositions.avocado);
  const [violetPos, setVioletPos] = useState<Position>(levelData.startPositions.violet);
  const [avocadoFacing, setAvocadoFacing] = useState<'left' | 'right'>('right');
  const [violetFacing, setVioletFacing] = useState<'left' | 'right'>('left');
  const [velocityY, setVelocityY] = useState(0);
  const [violetVelocityY, setVioletVelocityY] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [barriers, setBarriers] = useState<BarrierObj[]>([]);
  const [barriersRemaining, setBarriersRemaining] = useState(5);
  const [isUsingLaptop, setIsUsingLaptop] = useState(false);
  const [laptopCooldown, setLaptopCooldown] = useState(0);
  const [violetState, setVioletState] = useState<'chasing' | 'distracted' | 'wagging'>('chasing');
  const [isWagAttacking, setIsWagAttacking] = useState(false);
  const [survivalTime, setSurvivalTime] = useState(0);
  const [wagAttacks, setWagAttacks] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isShaking, setIsShaking] = useState(false);
  const [combo, setCombo] = useState(0);
  const [lastEscapeTime, setLastEscapeTime] = useState(0);
  const [achievement, setAchievement] = useState<{ id: string; title: string; description: string; icon: string } | null>(null);
  const [isMoving, setIsMoving] = useState(false);
  const [avocadoExpression, setAvocadoExpression] = useState<'happy' | 'worried' | 'focused' | 'scared' | 'confident'>('happy');
  const [actionTexts, setActionTexts] = useState<Array<{ id: string; x: number; y: number; text: string; type: 'pow' | 'woof' | 'bark' | 'escape' | 'build' | 'safe' }>>([]);

  // Responsive game bounds
  const GAME_WIDTH = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const GAME_HEIGHT = typeof window !== 'undefined' ? window.innerHeight : 720;
  const GROUND_Y = GAME_HEIGHT - 200;
  const GRAVITY = 0.8;
  const JUMP_STRENGTH = -16;
  const MOVE_SPEED = 6;
  const LAPTOP_DURATION = 4000;
  const LAPTOP_COOLDOWN_TIME = 12;
  const WAG_ATTACK_DISTANCE = 60;
  const LEVEL_GOAL_TIME = 30;

  // Timer
  useEffect(() => {
    if (gameOver || isPaused) return;
    const timer = setInterval(() => setSurvivalTime(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, [gameOver, isPaused]);

  // Level completion
  useEffect(() => {
    if (survivalTime >= LEVEL_GOAL_TIME && !gameOver) {
      setGameOver(true);
      setAvocadoExpression('happy');
      
      // Victory particles
      setParticles(prev => [...prev, ...createParticles(avocadoPos.x + 40, avocadoPos.y + 40, 'star', 20)]);
      
      // Check for achievements
      if (wagAttacks === 0) {
        setAchievement({ id: 'untouched', title: 'No more tails!', description: 'Dodged all wag attacks!', icon: '🛡️' });
      } else if (wagAttacks < 3) {
        setAchievement({ id: 'dodger', title: 'Master Dodger!', description: 'Less than 3 wag attacks!', icon: '⚡' });
      }
      
      const newSaveData: SaveData = {
        ...saveData,
        currentLevel: Math.max(saveData.currentLevel, level + 1),
        levelsCompleted: [...new Set([...saveData.levelsCompleted, level])],
        totalWagAttacks: saveData.totalWagAttacks + wagAttacks,
        totalBarriersBuilt: saveData.totalBarriersBuilt + (5 - barriersRemaining),
        bestSurvivalTime: Math.max(saveData.bestSurvivalTime, survivalTime),
      };
      saveGame(newSaveData);
      onLevelComplete(newSaveData);
    }
  }, [survivalTime, gameOver]);

  // Main game loop
  useEffect(() => {
    if (gameOver || isPaused) return;

    const keys: { [key: string]: boolean } = {};

    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = true;

      if ((e.key === ' ' || e.key === 'w') && !isJumping && avocadoPos.y >= GROUND_Y - 5) {
        e.preventDefault();
        setIsJumping(true);
        setVelocityY(JUMP_STRENGTH);
        setAvocadoExpression('focused');
        
        // Jump dust particles
        setParticles(prev => [...prev, ...createParticles(avocadoPos.x + 40, avocadoPos.y + 100, 'dust', 4)]);
        
        setTimeout(() => setAvocadoExpression('worried'), 300);
      }

      if (e.key.toLowerCase() === 'b' && barriersRemaining > 0 && !isUsingLaptop) {
        e.preventDefault();
        const newBarrier: BarrierObj = {
          id: `barrier-${Date.now()}`,
          x: avocadoPos.x + (avocadoFacing === 'right' ? 60 : -100),
          y: GROUND_Y - 70,
          width: 80,
          height: 70,
        };
        setBarriers(prev => [...prev, newBarrier]);
        setBarriersRemaining(prev => prev - 1);
        setAvocadoExpression('focused');
        
        // Build particles
        setParticles(prev => [...prev, ...createParticles(newBarrier.x + 40, newBarrier.y, 'sparkle', 5)]);
        
        // Action text
        setActionTexts(prev => [...prev, { 
          id: `action-${Date.now()}`, 
          x: newBarrier.x, 
          y: newBarrier.y - 50, 
          text: 'BUILD!', 
          type: 'build' 
        }]);
        
        // Check for combo
        const now = Date.now();
        if (now - lastEscapeTime < 3000) {
          setCombo(prev => prev + 1);
          if (combo + 1 === 3) {
            setAchievement({ id: 'combo3', title: 'Barrier Master!', description: '3 barriers in a row!', icon: '🧱' });
          }
        }
        setLastEscapeTime(now);
        
        setTimeout(() => setAvocadoExpression('worried'), 500);
      }

      if (e.key.toLowerCase() === 'l' && laptopCooldown === 0 && !isUsingLaptop) {
        e.preventDefault();
        setIsUsingLaptop(true);
        setLaptopCooldown(LAPTOP_COOLDOWN_TIME);
        setAvocadoExpression('confident');
        
        // Action text
        setActionTexts(prev => [...prev, { 
          id: `action-${Date.now()}`, 
          x: avocadoPos.x, 
          y: avocadoPos.y - 50, 
          text: 'IGNORE!', 
          type: 'safe' 
        }]);
        
        // Check for perfect timing achievement
        const dx = avocadoPos.x - violetPos.x;
        const dy = avocadoPos.y - violetPos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 100) {
          setAchievement({ id: 'close-call', title: 'Close Call!', description: 'Used laptop just in time!', icon: '💻' });
          setCombo(prev => prev + 1);
        }
        
        setTimeout(() => {
          setIsUsingLaptop(false);
          setAvocadoExpression('worried');
        }, LAPTOP_DURATION);
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        setIsPaused(prev => !prev);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = false;
    };

    const gameLoop = setInterval(() => {
      // Avocado movement
      let newX = avocadoPos.x;
      let newY = avocadoPos.y;
      let newVelY = velocityY;

      const isMovingNow = !isUsingLaptop && ((keys['arrowleft'] || keys['a']) || (keys['arrowright'] || keys['d']));
      setIsMoving(isMovingNow);

      if (!isUsingLaptop) {
        if (keys['arrowleft'] || keys['a']) {
          newX = Math.max(0, avocadoPos.x - MOVE_SPEED);
          setAvocadoFacing('left');
          // Dust particles when moving
          if (Math.random() < 0.3) {
            setParticles(prev => [...prev, ...createParticles(avocadoPos.x + 40, avocadoPos.y + 100, 'dust', 2)]);
          }
        }
        if (keys['arrowright'] || keys['d']) {
          newX = Math.min(GAME_WIDTH - 100, avocadoPos.x + MOVE_SPEED);
          setAvocadoFacing('right');
          // Dust particles when moving
          if (Math.random() < 0.3) {
            setParticles(prev => [...prev, ...createParticles(avocadoPos.x + 40, avocadoPos.y + 100, 'dust', 2)]);
          }
        }
      }

      // Gravity
      if (isJumping || newY < GROUND_Y) {
        newVelY += GRAVITY;
        newY += newVelY;
        if (newY >= GROUND_Y) {
          newY = GROUND_Y;
          newVelY = 0;
          setIsJumping(false);
        }
      }

      setAvocadoPos({ x: newX, y: newY });
      setVelocityY(newVelY);

      // Improved Violet Violator AI
      if (!isUsingLaptop) {
        // Random distraction with personality
        if (violetState === 'chasing' && Math.random() < levelData.violetDistractionChance * 0.5) {
          setVioletState('distracted');
          setTimeout(() => setVioletState('chasing'), 1500 + Math.random() * 1500);
        }

        if (violetState === 'chasing') {
          let newVioletX = violetPos.x;
          let newVioletY = violetPos.y;

          const dx = newX - violetPos.x;
          const dy = newY - violetPos.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance > WAG_ATTACK_DISTANCE) {
            // More intelligent pathfinding - jump over barriers
            let speed = levelData.violetSpeed;
            
            // Speed boost when far away
            if (distance > 300) speed *= 1.3;
            
            newVioletX += (dx / distance) * speed;
            
            // Violet Violator can jump!
            if (violetVelocityY === 0 && Math.random() < 0.02) {
              setVioletVelocityY(-12);
            }

            // Check barrier collision
            let blocked = false;
            for (const barrier of barriers) {
              if (
                newVioletX < barrier.x + barrier.width &&
                newVioletX + 100 > barrier.x &&
                violetPos.y < barrier.y + barrier.height &&
                violetPos.y + 80 > barrier.y
              ) {
                blocked = true;
                // Try to jump over
                if (violetVelocityY === 0) {
                  setVioletVelocityY(-14);
                }
                break;
              }
            }

            if (!blocked) {
              setVioletPos({ x: newVioletX, y: violetPos.y });
              setVioletFacing(dx < 0 ? 'left' : 'right');
            }
          } else if (!isWagAttacking) {
            // WAG ATTACK!
            setIsWagAttacking(true);
            setVioletState('wagging');
            setWagAttacks(prev => prev + 1);
            setAvocadoExpression('scared');
            
            // Action text
            setActionTexts(prev => [...prev, { 
              id: `action-${Date.now()}`, 
              x: (avocadoPos.x + violetPos.x) / 2, 
              y: (avocadoPos.y + violetPos.y) / 2 - 50, 
              text: 'WAG ATTACK!', 
              type: 'woof' 
            }]);
            
            // Screen shake!
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 500);
            
            // Heart particles!
            setParticles(prev => [...prev, ...createParticles(violetPos.x + 50, violetPos.y + 40, 'heart', 8)]);
            
            // Reset combo
            setCombo(0);
            
            setTimeout(() => {
              setIsWagAttacking(false);
              setVioletState('chasing');
              setAvocadoExpression('worried');
            }, 2000);
          }
        }

        // Violet Violator gravity
        let newVioletY = violetPos.y + violetVelocityY;
        let newVioletVelY = violetVelocityY;
        
        if (newVioletY < GROUND_Y) {
          newVioletVelY += GRAVITY;
        } else {
          newVioletY = GROUND_Y;
          newVioletVelY = 0;
        }
        
        setVioletPos(prev => ({ ...prev, y: newVioletY }));
        setVioletVelocityY(newVioletVelY);
      }
    }, 1000 / 60);

    const cooldownTimer = setInterval(() => {
      setLaptopCooldown(prev => Math.max(0, prev - 1));
    }, 1000);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      clearInterval(gameLoop);
      clearInterval(cooldownTimer);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [avocadoPos, violetPos, velocityY, violetVelocityY, isJumping, barriers, barriersRemaining, isUsingLaptop, violetState, isWagAttacking, gameOver, isPaused]);

  const progressPercent = (survivalTime / LEVEL_GOAL_TIME) * 100;

  const handleParticleExpire = (id: string) => {
    setParticles(prev => prev.filter(p => p.id !== id));
  };

  // Theme-based sky gradient
  const skyGradient = {
    grassland: 'from-sky-400 via-sky-300 to-green-300',
    beach: 'from-sky-300 via-cyan-200 to-yellow-100',
    office: 'from-gray-400 via-gray-300 to-gray-200'
  }[levelData.theme];

  return (
    <ScreenShake intensity={15} duration={500} isShaking={isShaking}>
      <div className={`min-h-screen w-screen bg-gradient-to-b ${skyGradient} overflow-hidden relative`}>
      {/* Adventure Time styled environment */}
      <Cloud x={GAME_WIDTH * 0.1} y={80} size="large" />
      <Cloud x={GAME_WIDTH * 0.5} y={120} size="medium" />
      <Cloud x={GAME_WIDTH * 0.75} y={60} size="small" />

      {/* UI Header - AT Style */}
      <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-600 to-purple-500 border-b-6 border-black p-4 z-20 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-white text-2xl" style={{ fontFamily: 'Impact, sans-serif', textShadow: '2px 2px 0 #000' }}>
              {levelData.name}
            </h2>
            <p className="text-purple-200">{levelData.description}</p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="bg-white border-4 border-black px-4 py-2 rounded-xl shadow-lg">
              <div className="text-purple-900" style={{ fontFamily: 'Impact, sans-serif' }}>
                ⏱️ {survivalTime}s / {LEVEL_GOAL_TIME}s
              </div>
            </div>
            <div className="bg-red-500 border-4 border-black px-4 py-2 rounded-xl shadow-lg">
              <div className="text-white" style={{ fontFamily: 'Impact, sans-serif' }}>
                💥 Wags: {wagAttacks}
              </div>
            </div>
            {combo > 0 && (
              <div className="bg-orange-500 border-4 border-black px-4 py-2 rounded-xl shadow-lg" style={{ animation: 'pop 0.5s ease-out infinite' }}>
                <div className="text-white" style={{ fontFamily: 'Impact, sans-serif' }}>
                  🔥 COMBO x{combo}
                </div>
              </div>
            )}
            <button
              onClick={onMainMenu}
              className="bg-yellow-400 hover:bg-yellow-500 border-4 border-black px-4 py-2 rounded-xl transition-all hover:-translate-y-1 shadow-lg"
              style={{ fontFamily: 'Impact, sans-serif' }}
            >
              MENU
            </button>
          </div>
        </div>
        {/* Progress bar */}
        <div className="mt-3 w-full bg-white border-4 border-black rounded-full h-6 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-1000"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      {/* HUD - AT Style */}
      <div className="absolute top-32 left-4 bg-white border-6 border-black rounded-2xl p-4 z-[60] shadow-2xl" style={{ animation: 'slide-in 0.5s ease-out' }}>
        <h3 className="text-green-900 mb-3" style={{ fontFamily: 'Impact, sans-serif' }}>
          🥑 ABOGADO'S TOOLS
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span>🧱</span>
            <div className="flex-1">
              <div className="text-sm">Barriers</div>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div 
                    key={i}
                    className={`w-6 h-6 border-3 border-black rounded ${i < barriersRemaining ? 'bg-amber-600' : 'bg-gray-300'}`}
                  ></div>
                ))}
              </div>
            </div>
            <span className="text-xs bg-black text-white px-2 py-1 rounded">B</span>
          </div>
          <div className="flex items-center gap-2">
            <span>💻</span>
            <div className="flex-1">
              <div className="text-sm">Laptop Ignore</div>
              <div className={`w-full h-6 border-3 border-black rounded overflow-hidden ${laptopCooldown > 0 ? 'bg-gray-400' : 'bg-green-500'}`}>
                {laptopCooldown > 0 && (
                  <div className="h-full bg-gray-600 flex items-center justify-center text-white text-xs" style={{ fontFamily: 'Impact, sans-serif' }}>
                    {laptopCooldown}s
                  </div>
                )}
              </div>
            </div>
            <span className="text-xs bg-black text-white px-2 py-1 rounded">L</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t-3 border-black text-xs space-y-1">
          <div>⬅️➡️ / A/D - Move</div>
          <div>SPACE / W - Jump</div>
          <div>ESC - Pause</div>
        </div>
      </div>

      {/* Pause Screen */}
      {isPaused && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-30">
          <div className="bg-yellow-300 border-8 border-black rounded-3xl p-10 text-center shadow-2xl" style={{ animation: 'pop 0.3s ease-out' }}>
            <h2 className="text-6xl mb-4" style={{ fontFamily: 'Impact, sans-serif', textShadow: '3px 3px 0 #000' }}>
              ⏸️ PAUSED
            </h2>
            <p className="text-2xl mb-6">Press ESC to continue</p>
            <button 
              onClick={() => setIsPaused(false)}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl border-4 border-black text-2xl transition-all hover:-translate-y-1"
              style={{ fontFamily: 'Impact, sans-serif' }}
            >
              RESUME
            </button>
          </div>
        </div>
      )}

      {/* Victory Screen */}
      {gameOver && survivalTime >= LEVEL_GOAL_TIME && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-30">
          <div className="bg-gradient-to-br from-yellow-300 to-yellow-400 border-8 border-black rounded-3xl p-10 text-center shadow-2xl max-w-lg" style={{ animation: 'bounce-in 0.6s ease-out' }}>
            <h2 className="text-6xl text-purple-900 mb-4" style={{ fontFamily: 'Impact, sans-serif', textShadow: '3px 3px 0 #fff' }}>
              🎉 BANANIGANS! 🎉
            </h2>
            <p className="text-3xl text-purple-800 mb-2">Level Complete!</p>
            <p className="text-xl text-purple-700 mb-6">Survived {wagAttacks} Wag Attacks!</p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={onMainMenu}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl border-4 border-black text-xl transition-all hover:-translate-y-1"
                style={{ fontFamily: 'Impact, sans-serif' }}
              >
                MENU
              </button>
              <button 
                onClick={() => {
                  // The component will remount with the new level thanks to the key prop in App.tsx
                  // Just close the victory screen to trigger the remount
                  const newSaveData: SaveData = {
                    ...saveData,
                    currentLevel: Math.max(saveData.currentLevel, level + 1),
                    levelsCompleted: [...new Set([...saveData.levelsCompleted, level])],
                    totalWagAttacks: saveData.totalWagAttacks + wagAttacks,
                    totalBarriersBuilt: saveData.totalBarriersBuilt + (5 - barriersRemaining),
                    bestSurvivalTime: Math.max(saveData.bestSurvivalTime, survivalTime),
                  };
                  onLevelComplete(newSaveData);
                }}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl border-4 border-black text-xl transition-all hover:-translate-y-1"
                style={{ fontFamily: 'Impact, sans-serif' }}
              >
                NEXT LEVEL
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Game World */}
      <div className="relative h-screen w-screen overflow-hidden">
        {/* Sky background */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400 to-sky-200 pointer-events-none"></div>
        
        {/* Theme-based environment */}
        {levelData.theme === 'grassland' && (
          <>
            {/* LAYER 1: Mountains - furthest back */}
            <div style={{ position: 'absolute', zIndex: 1, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <Mountain x={GAME_WIDTH * -0.05} width={GAME_WIDTH * 0.25} height={280} color="#9AA5B8" snowCap={true} />
              <Mountain x={GAME_WIDTH * 0.18} width={GAME_WIDTH * 0.23} height={260} color="#8E9AAF" snowCap={true} />
              <Mountain x={GAME_WIDTH * 0.38} width={GAME_WIDTH * 0.28} height={300} color="#9AA5B8" snowCap={true} />
              <Mountain x={GAME_WIDTH * 0.62} width={GAME_WIDTH * 0.24} height={270} color="#8E9AAF" snowCap={true} />
              <Mountain x={GAME_WIDTH * 0.82} width={GAME_WIDTH * 0.26} height={290} color="#9AA5B8" snowCap={true} />
            </div>
            
            {/* LAYER 2: Far distant hills */}
            <div style={{ position: 'absolute', zIndex: 2, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <Hill x={GAME_WIDTH * -0.1} width={GAME_WIDTH * 0.35} height={520} color="#A8D08D" />
              <Hill x={GAME_WIDTH * 0.2} width={GAME_WIDTH * 0.38} height={540} color="#B4D7A8" />
              <Hill x={GAME_WIDTH * 0.5} width={GAME_WIDTH * 0.35} height={530} color="#A8D08D" />
              <Hill x={GAME_WIDTH * 0.8} width={GAME_WIDTH * 0.4} height={525} color="#B4D7A8" />
            </div>
            
            {/* LAYER 3: Mid-distant hills */}
            <div style={{ position: 'absolute', zIndex: 3, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <Hill x={GAME_WIDTH * -0.13} width={GAME_WIDTH * 0.38} height={600} color="#93C47D" />
              <Hill x={GAME_WIDTH * 0.23} width={GAME_WIDTH * 0.4} height={620} color="#9CCC65" />
              <Hill x={GAME_WIDTH * 0.53} width={GAME_WIDTH * 0.38} height={610} color="#93C47D" />
              <Hill x={GAME_WIDTH * 0.83} width={GAME_WIDTH * 0.41} height={605} color="#9CCC65" />
            </div>
            
            {/* LAYER 4: Near-distant hills */}
            <div style={{ position: 'absolute', zIndex: 4, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <Hill x={GAME_WIDTH * -0.08} width={GAME_WIDTH * 0.33} height={660} color="#7CB342" />
              <Hill x={GAME_WIDTH * 0.25} width={GAME_WIDTH * 0.35} height={680} color="#8BC34A" />
              <Hill x={GAME_WIDTH * 0.55} width={GAME_WIDTH * 0.34} height={670} color="#7CB342" />
              <Hill x={GAME_WIDTH * 0.85} width={GAME_WIDTH * 0.36} height={665} color="#8BC34A" />
            </div>
            
            {/* LAYER 5: Back forest row */}
            <div style={{ position: 'absolute', zIndex: 5, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <ForestTree x={GAME_WIDTH * 0.05} y={GROUND_Y - 520} variant={1} size={2.5} />
              <ForestTree x={GAME_WIDTH * 0.12} y={GROUND_Y - 540} variant={2} size={2.6} />
              <ForestTree x={GAME_WIDTH * 0.19} y={GROUND_Y - 510} variant={3} size={2.4} />
              <ForestTree x={GAME_WIDTH * 0.27} y={GROUND_Y - 535} variant={1} size={2.5} />
              <ForestTree x={GAME_WIDTH * 0.35} y={GROUND_Y - 515} variant={2} size={2.4} />
              <ForestTree x={GAME_WIDTH * 0.43} y={GROUND_Y - 545} variant={3} size={2.6} />
              <ForestTree x={GAME_WIDTH * 0.51} y={GROUND_Y - 520} variant={1} size={2.5} />
              <ForestTree x={GAME_WIDTH * 0.59} y={GROUND_Y - 530} variant={2} size={2.5} />
              <ForestTree x={GAME_WIDTH * 0.67} y={GROUND_Y - 515} variant={3} size={2.4} />
              <ForestTree x={GAME_WIDTH * 0.75} y={GROUND_Y - 540} variant={1} size={2.6} />
              <ForestTree x={GAME_WIDTH * 0.83} y={GROUND_Y - 525} variant={2} size={2.5} />
              <ForestTree x={GAME_WIDTH * 0.91} y={GROUND_Y - 535} variant={3} size={2.5} />
              <ForestTree x={GAME_WIDTH * 0.98} y={GROUND_Y - 520} variant={1} size={2.4} />
            </div>
            
            {/* LAYER 6: Mid forest row */}
            <div style={{ position: 'absolute', zIndex: 6, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <ForestTree x={GAME_WIDTH * 0.08} y={GROUND_Y - 440} variant={2} size={2.0} />
              <ForestTree x={GAME_WIDTH * 0.16} y={GROUND_Y - 455} variant={3} size={2.1} />
              <ForestTree x={GAME_WIDTH * 0.24} y={GROUND_Y - 435} variant={1} size={1.9} />
              <ForestTree x={GAME_WIDTH * 0.32} y={GROUND_Y - 450} variant={2} size={2.0} />
              <ForestTree x={GAME_WIDTH * 0.4} y={GROUND_Y - 440} variant={3} size={2.0} />
              <ForestTree x={GAME_WIDTH * 0.48} y={GROUND_Y - 460} variant={1} size={2.1} />
              <ForestTree x={GAME_WIDTH * 0.56} y={GROUND_Y - 445} variant={2} size={2.0} />
              <ForestTree x={GAME_WIDTH * 0.64} y={GROUND_Y - 435} variant={3} size={1.9} />
              <ForestTree x={GAME_WIDTH * 0.72} y={GROUND_Y - 455} variant={1} size={2.1} />
              <ForestTree x={GAME_WIDTH * 0.8} y={GROUND_Y - 440} variant={2} size={2.0} />
              <ForestTree x={GAME_WIDTH * 0.88} y={GROUND_Y - 450} variant={3} size={2.0} />
              <ForestTree x={GAME_WIDTH * 0.96} y={GROUND_Y - 435} variant={1} size={1.9} />
            </div>
            
            {/* LAYER 7: Front forest row */}
            <div style={{ position: 'absolute', zIndex: 7, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <ForestTree x={GAME_WIDTH * 0.04} y={GROUND_Y - 370} variant={3} size={1.6} />
              <ForestTree x={GAME_WIDTH * 0.13} y={GROUND_Y - 385} variant={1} size={1.7} />
              <ForestTree x={GAME_WIDTH * 0.22} y={GROUND_Y - 375} variant={2} size={1.6} />
              <ForestTree x={GAME_WIDTH * 0.31} y={GROUND_Y - 390} variant={3} size={1.7} />
              <ForestTree x={GAME_WIDTH * 0.4} y={GROUND_Y - 380} variant={1} size={1.6} />
              <ForestTree x={GAME_WIDTH * 0.49} y={GROUND_Y - 395} variant={2} size={1.7} />
              <ForestTree x={GAME_WIDTH * 0.58} y={GROUND_Y - 375} variant={3} size={1.6} />
              <ForestTree x={GAME_WIDTH * 0.67} y={GROUND_Y - 385} variant={1} size={1.7} />
              <ForestTree x={GAME_WIDTH * 0.76} y={GROUND_Y - 380} variant={2} size={1.6} />
              <ForestTree x={GAME_WIDTH * 0.85} y={GROUND_Y - 390} variant={3} size={1.7} />
              <ForestTree x={GAME_WIDTH * 0.94} y={GROUND_Y - 375} variant={1} size={1.6} />
            </div>

            {/* LAYER 8: Environmental decorations */}
            <div style={{ position: 'absolute', zIndex: 8, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <Tree x={GAME_WIDTH * 0.12} y={GROUND_Y - 300} variant={1} size={2.5} />
              <Tree x={GAME_WIDTH * 0.68} y={GROUND_Y - 275} variant={2} size={2.5} />
              <Bush x={GAME_WIDTH * 0.33} y={GROUND_Y - 125} size={2.5} />
              <Bush x={GAME_WIDTH * 0.78} y={GROUND_Y - 125} size={2.5} />
              <Rock x={GAME_WIDTH * 0.25} y={GROUND_Y - 35} size="medium" />
              <Rock x={GAME_WIDTH * 0.55} y={GROUND_Y - 25} size="small" />
            </div>

            {/* LAYER 9: Ground */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-green-600 border-t-6 border-black" style={{ zIndex: 9 }}></div>
            
            {/* LAYER 10: Grass tufts on ground */}
            <div style={{ position: 'absolute', zIndex: 10, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <GrassTuft x={GAME_WIDTH * 0.1} y={GROUND_Y + 30} size={2} />
              <GrassTuft x={GAME_WIDTH * 0.2} y={GROUND_Y + 40} size={1.5} />
              <GrassTuft x={GAME_WIDTH * 0.4} y={GROUND_Y + 35} size={2} />
              <GrassTuft x={GAME_WIDTH * 0.6} y={GROUND_Y + 40} size={1.8} />
              <GrassTuft x={GAME_WIDTH * 0.75} y={GROUND_Y + 38} size={2.2} />
              <GrassTuft x={GAME_WIDTH * 0.9} y={GROUND_Y + 35} size={1.7} />
            </div>
          </>
        )}

        {levelData.theme === 'beach' && (
          <>
            {/* LAYER 1: Ocean backdrop */}
            <div className="absolute left-0 right-0" style={{ zIndex: 1, top: GROUND_Y - 500, height: 500 }}>
              <svg width={GAME_WIDTH} height="500" viewBox={`0 0 ${GAME_WIDTH} 500`} style={{ display: 'block' }}>
                <defs>
                  <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#4DD0E1" />
                    <stop offset="50%" stopColor="#26C6DA" />
                    <stop offset="100%" stopColor="#00ACC1" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width={GAME_WIDTH} height="500" fill="url(#oceanGradient)" />
                <line x1="0" y1="150" x2={GAME_WIDTH} y2="150" stroke="#00838F" strokeWidth="3" opacity="0.6"/>
                <path d={`M 0 160 Q ${GAME_WIDTH * 0.25} 155 ${GAME_WIDTH * 0.5} 160 T ${GAME_WIDTH} 160`} 
                  fill="none" stroke="#B3E5FC" strokeWidth="2" opacity="0.4"/>
                <path d={`M 0 180 Q ${GAME_WIDTH * 0.2} 175 ${GAME_WIDTH * 0.4} 180 T ${GAME_WIDTH * 0.8} 180 T ${GAME_WIDTH} 180`} 
                  fill="none" stroke="#B3E5FC" strokeWidth="2" opacity="0.5"/>
                <path d={`M 0 210 Q ${GAME_WIDTH * 0.3} 205 ${GAME_WIDTH * 0.6} 210 T ${GAME_WIDTH} 210`} 
                  fill="none" stroke="#80DEEA" strokeWidth="3" opacity="0.6"/>
                <circle cx={GAME_WIDTH * 0.2} cy="170" r="2" fill="#FFF" opacity="0.8"/>
                <circle cx={GAME_WIDTH * 0.45} cy="185" r="2.5" fill="#FFF" opacity="0.7"/>
                <circle cx={GAME_WIDTH * 0.7} cy="175" r="2" fill="#FFF" opacity="0.8"/>
                <circle cx={GAME_WIDTH * 0.85} cy="195" r="2" fill="#FFF" opacity="0.6"/>
                <circle cx={GAME_WIDTH * 0.15} cy="200" r="1.5" fill="#FFF" opacity="0.9"/>
                <circle cx={GAME_WIDTH * 0.6} cy="205" r="2" fill="#FFF" opacity="0.7"/>
              </svg>
            </div>

            {/* LAYER 2: Sailboats in distance */}
            <div style={{ position: 'absolute', zIndex: 2, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <Sailboat startX={-600} y={GROUND_Y - 480} duration={40} delay={0} withStuart={false} scale={0.5} />
              <Sailboat startX={-600} y={GROUND_Y - 420} duration={35} delay={15} withStuart={true} scale={0.7} />
              <Sailboat startX={-600} y={GROUND_Y - 360} duration={32} delay={8} withStuart={false} scale={0.85} />
            </div>

            {/* LAYER 3: Far background sand dunes */}
            <div style={{ position: 'absolute', zIndex: 3, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <SandDune x={-100} width={380} height={320} />
              <SandDune x={GAME_WIDTH * 0.3} width={420} height={340} />
              <SandDune x={GAME_WIDTH * 0.7} width={400} height={330} />
            </div>
            
            {/* LAYER 4: Mid background sand dunes */}
            <div style={{ position: 'absolute', zIndex: 4, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <SandDune x={50} width={350} height={240} />
              <SandDune x={GAME_WIDTH * 0.45} width={380} height={260} />
              <SandDune x={GAME_WIDTH * 0.82} width={360} height={250} />
            </div>
            
            {/* LAYER 5: Palm trees */}
            <div style={{ position: 'absolute', zIndex: 5, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <PalmTree x={GAME_WIDTH * 0.08} y={GROUND_Y - 340} size={2.0} />
              <PalmTree x={GAME_WIDTH * 0.52} y={GROUND_Y - 350} size={2.2} />
              <PalmTree x={GAME_WIDTH * 0.75} y={GROUND_Y - 330} size={1.8} />
              <PalmTree x={GAME_WIDTH * 0.28} y={GROUND_Y - 345} size={2.1} />
              <PalmTree x={GAME_WIDTH * 0.9} y={GROUND_Y - 335} size={1.9} />
            </div>
            
            {/* LAYER 6: Foreground sand dunes */}
            <div style={{ position: 'absolute', zIndex: 6, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <SandDune x={-50} width={400} height={150} />
              <SandDune x={GAME_WIDTH * 0.3} width={500} height={180} />
              <SandDune x={GAME_WIDTH * 0.65} width={450} height={160} />
            </div>

            {/* LAYER 7: Beach umbrellas */}
            <div style={{ position: 'absolute', zIndex: 7, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <BeachUmbrella x={GAME_WIDTH * 0.25} y={GROUND_Y - 120} color="#FF6B9D" />
              <BeachUmbrella x={GAME_WIDTH * 0.65} y={GROUND_Y - 110} color="#9D4EDD" />
            </div>
            
            {/* LAYER 8: Ground - sandy beach */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-yellow-200 border-t-6 border-black" style={{ zIndex: 8 }}></div>

            {/* LAYER 9: Seashells and waves on ground */}
            <div style={{ position: 'absolute', zIndex: 9, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <Seashell x={GAME_WIDTH * 0.18} y={GROUND_Y - 25} variant={1} />
              <Seashell x={GAME_WIDTH * 0.35} y={GROUND_Y - 20} variant={2} />
              <Seashell x={GAME_WIDTH * 0.55} y={GROUND_Y - 25} variant={3} />
              <Seashell x={GAME_WIDTH * 0.82} y={GROUND_Y - 22} variant={1} />
              <Seashell x={GAME_WIDTH * 0.42} y={GROUND_Y - 18} variant={2} />
              <Wave x={0} y={GROUND_Y + 80} width={GAME_WIDTH / 3} />
              <Wave x={GAME_WIDTH / 3} y={GROUND_Y + 85} width={GAME_WIDTH / 3} />
              <Wave x={(GAME_WIDTH * 2) / 3} y={GROUND_Y + 80} width={GAME_WIDTH / 3} />
            </div>
          </>
        )}

        {levelData.theme === 'office' && (
          <>
            {/* LAYER 1: City background */}
            <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-b from-gray-300 to-gray-400 border-t-6 border-black" style={{ zIndex: 1 }}></div>
            
            {/* LAYER 2: Far background office buildings - bigger, more dramatic */}
            <div style={{ position: 'absolute', zIndex: 2, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <OfficeBuilding x={GAME_WIDTH * 0.05} y={GROUND_Y - 480} floors={10} />
              <OfficeBuilding x={GAME_WIDTH * 0.25} y={GROUND_Y - 420} floors={8} />
              <OfficeBuilding x={GAME_WIDTH * 0.45} y={GROUND_Y - 450} floors={9} />
              <OfficeBuilding x={GAME_WIDTH * 0.68} y={GROUND_Y - 400} floors={7} />
              <OfficeBuilding x={GAME_WIDTH * 0.88} y={GROUND_Y - 460} floors={9} />
            </div>
            
            {/* LAYER 3: Mid-ground buildings */}
            <div style={{ position: 'absolute', zIndex: 3, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <OfficeBuilding x={GAME_WIDTH * 0.15} y={GROUND_Y - 340} floors={6} />
              <OfficeBuilding x={GAME_WIDTH * 0.55} y={GROUND_Y - 360} floors={7} />
              <OfficeBuilding x={GAME_WIDTH * 0.78} y={GROUND_Y - 320} floors={5} />
            </div>
            
            {/* LAYER 4: Decorative palm trees and regular trees */}
            <div style={{ position: 'absolute', zIndex: 4, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <PalmTree x={GAME_WIDTH * 0.12} y={GROUND_Y - 280} size={1.6} />
              <Tree x={GAME_WIDTH * 0.35} y={GROUND_Y - 300} variant={1} size={2} />
              <PalmTree x={GAME_WIDTH * 0.62} y={GROUND_Y - 290} size={1.7} />
              <Tree x={GAME_WIDTH * 0.85} y={GROUND_Y - 280} variant={2} size={1.8} />
            </div>
            
            {/* LAYER 5: Ground - pavement */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gray-600 border-t-6 border-black" style={{ zIndex: 5 }}></div>
            
            {/* LAYER 6: Foreground traffic cones and barriers */}
            <div style={{ position: 'absolute', zIndex: 6, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <TrafficCone x={GAME_WIDTH * 0.3} y={GROUND_Y - 50} />
              <TrafficCone x={GAME_WIDTH * 0.5} y={GROUND_Y - 50} />
              <TrafficCone x={GAME_WIDTH * 0.75} y={GROUND_Y - 50} />
              <Fence x={GAME_WIDTH * 0.4} y={GROUND_Y - 80} panels={3} />
            </div>
          </>
        )}

        {levelData.theme === 'themepark' && (
          <>
            {/* LAYER 1: Theme park sky with fireworks */}
            <div className="absolute left-0 right-0" style={{ zIndex: 1, top: GROUND_Y - 500, height: 500 }}>
              <svg width={GAME_WIDTH} height="500" viewBox={`0 0 ${GAME_WIDTH} 500`} style={{ display: 'block' }}>
                <defs>
                  <linearGradient id="themeParkSky" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#87CEEB" />
                    <stop offset="50%" stopColor="#B3E5FC" />
                    <stop offset="100%" stopColor="#FFE0F0" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width={GAME_WIDTH} height="500" fill="url(#themeParkSky)" />
                <circle cx={GAME_WIDTH * 0.2} cy="80" r="2" fill="#FF6B9D" opacity="0.8"/>
                <circle cx={GAME_WIDTH * 0.25} cy="85" r="1.5" fill="#FFD93D" opacity="0.9"/>
                <circle cx={GAME_WIDTH * 0.23} cy="90" r="1.8" fill="#9D4EDD" opacity="0.7"/>
                <circle cx={GAME_WIDTH * 0.7} cy="100" r="2" fill="#4ECDC4" opacity="0.8"/>
                <circle cx={GAME_WIDTH * 0.73} cy="95" r="1.5" fill="#FF6B9D" opacity="0.9"/>
                <circle cx={GAME_WIDTH * 0.68} cy="105" r="1.8" fill="#FFD93D" opacity="0.8"/>
              </svg>
            </div>

            {/* LAYER 2: Background castle and roller coaster */}
            <div style={{ position: 'absolute', zIndex: 2, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <ThemeParkCastle x={GAME_WIDTH * 0.35} y={GROUND_Y - 550} />
              <RollerCoaster x={GAME_WIDTH * 0.05} y={GROUND_Y - 400} width={GAME_WIDTH * 0.4} />
            </div>
            
            {/* LAYER 3: Gift shop and teacup ride */}
            <div style={{ position: 'absolute', zIndex: 3, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <GiftShop x={GAME_WIDTH * 0.75} y={GROUND_Y - 270} />
              <TeacupRide x={GAME_WIDTH * 0.12} y={GROUND_Y - 240} />
              <ThemeParkBalloons x={GAME_WIDTH * 0.08} y={GROUND_Y - 250} />
              <ThemeParkBalloons x={GAME_WIDTH * 0.85} y={GROUND_Y - 280} />
            </div>
            
            {/* LAYER 3.5: Ferris wheel in front of gift shop */}
            <div style={{ position: 'absolute', zIndex: 4, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <FerrisWheel x={GAME_WIDTH * 0.65} y={GROUND_Y - 380} size={1.8} />
            </div>
            
            {/* LAYER 5: Flags and banners */}
            <div className="absolute" style={{ zIndex: 5, left: 0, top: GROUND_Y - 180, width: '100%' }}>
              <svg width={GAME_WIDTH} height="50" viewBox={`0 0 ${GAME_WIDTH} 50`}>
                <path d={`M 0 10 ${Array.from({ length: 20 }).map((_, i) => {
                  const x = (GAME_WIDTH / 20) * i;
                  return `L ${x} 10 L ${x + GAME_WIDTH / 40} 30`;
                }).join(' ')} L ${GAME_WIDTH} 10`} 
                  fill="none" stroke="#000" strokeWidth="3"/>
                {Array.from({ length: 20 }).map((_, i) => {
                  const colors = ['#FF6B9D', '#FFD93D', '#4ECDC4', '#9D4EDD', '#FF6B9D'];
                  const x = (GAME_WIDTH / 20) * i;
                  return (
                    <polygon 
                      key={i}
                      points={`${x},10 ${x + GAME_WIDTH / 40},30 ${x},10`}
                      fill={colors[i % colors.length]}
                      stroke="#000"
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>
            </div>
            
            {/* LAYER 6: Snack carts */}
            <div style={{ position: 'absolute', zIndex: 6, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <SnackCart x={GAME_WIDTH * 0.25} y={GROUND_Y - 180} type="popcorn" />
              <SnackCart x={GAME_WIDTH * 0.55} y={GROUND_Y - 180} type="icecream" />
              <SnackCart x={GAME_WIDTH * 0.85} y={GROUND_Y - 180} type="churro" />
            </div>
            
            {/* LAYER 7: Static park visitors */}
            <div style={{ position: 'absolute', zIndex: 7, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <ThemeParkVisitor x={GAME_WIDTH * 0.2} y={GROUND_Y - 120} color="#4ECDC4" />
              <ThemeParkVisitor x={GAME_WIDTH * 0.35} y={GROUND_Y - 120} color="#FFD93D" />
              <ThemeParkVisitor x={GAME_WIDTH * 0.6} y={GROUND_Y - 120} color="#FF6B9D" />
              <ThemeParkVisitor x={GAME_WIDTH * 0.8} y={GROUND_Y - 120} color="#9D4EDD" />
            </div>
            
            {/* LAYER 8: Ground - colorful bricks */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-pink-200 to-pink-300 border-t-6 border-black" style={{ zIndex: 8 }}>
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.3 }}>
                {Array.from({ length: 8 }).map((_, row) => (
                  Array.from({ length: 60 }).map((_, col) => (
                    <rect 
                      key={`${row}-${col}`}
                      x={col * (100 / 30) + (row % 2 === 0 ? 0 : (100 / 60))} 
                      y={row * 12.5} 
                      width={100 / 30 - 0.5} 
                      height="11.5" 
                      fill="none" 
                      stroke="#000" 
                      strokeWidth="0.3"
                    />
                  ))
                ))}
              </svg>
            </div>
            
            {/* LAYER 8: Walking parody Disney characters */}
            <div style={{ position: 'absolute', zIndex: 14, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <ThemeParkCharacter startX={-400} y={GROUND_Y - 140} duration={30} delay={0} type="mouse" />
              <ThemeParkCharacter startX={-400} y={GROUND_Y - 140} duration={35} delay={12} type="princess" />
              <ThemeParkCharacter startX={-400} y={GROUND_Y - 140} duration={32} delay={24} type="duck" />
            </div>
          </>
        )}

        {/* Level obstacles - properly layered */}
        <div style={{ position: 'absolute', zIndex: 15, left: 0, top: 0, width: '100%', height: '100%' }}>
          {levelData.obstacles.map(obstacle => (
            <div
              key={obstacle.id}
              className="absolute"
              style={{
                left: `${obstacle.x}px`,
                top: `${obstacle.y}px`,
                zIndex: obstacle.type === 'platform' ? 12 : 
                        obstacle.type === 'rock' ? 10 :
                        obstacle.type === 'barrier' ? 11 :
                        levelData.theme === 'office' ? 4 : 10,
              }}
            >
              {obstacle.type === 'platform' && (
                <svg width={obstacle.width} height={obstacle.height} viewBox={`0 0 ${obstacle.width} ${obstacle.height}`}>
                  {/* Themed platforms based on level theme */}
                  {levelData.theme === 'grassland' && (
                    <>
                      {/* Wooden plank platform */}
                      <rect width={obstacle.width} height={obstacle.height} fill="#8B4513" stroke="#000" strokeWidth="4" rx="4"/>
                      <rect x="4" y="4" width={obstacle.width - 8} height={obstacle.height - 8} fill="#A0522D"/>
                      {/* Wood grain */}
                      {Array.from({ length: 3 }).map((_, i) => (
                        <line key={i} x1="8" y1={obstacle.height / 2 - 5 + i * 5} x2={obstacle.width - 8} y2={obstacle.height / 2 - 5 + i * 5} stroke="#654321" strokeWidth="1" opacity="0.4"/>
                      ))}
                      {/* Grass on top */}
                      <path d={`M 0 0 L 0 -12 Q 5 -15 10 -12 L 10 0 Z`} fill="#76c442" stroke="#000" strokeWidth="2"/>
                      <path d={`M ${obstacle.width - 10} 0 L ${obstacle.width - 10} -10 Q ${obstacle.width - 5} -13 ${obstacle.width} -10 L ${obstacle.width} 0 Z`} fill="#76c442" stroke="#000" strokeWidth="2"/>
                    </>
                  )}
                  {levelData.theme === 'beach' && (
                    <>
                      {/* Sandy colored platform */}
                      <rect width={obstacle.width} height={obstacle.height} fill="#F4A460" stroke="#000" strokeWidth="4" rx="4"/>
                      <rect x="4" y="4" width={obstacle.width - 8} height={obstacle.height - 8} fill="#DEB887"/>
                      {/* Bamboo texture */}
                      {Array.from({ length: Math.floor(obstacle.width / 30) }).map((_, i) => (
                        <rect key={i} x={8 + i * 30} y="4" width="22" height={obstacle.height - 8} fill="#D2B48C" stroke="#8B4513" strokeWidth="1"/>
                      ))}
                    </>
                  )}
                  {levelData.theme === 'office' && (
                    <>
                      {/* Metal/industrial platform */}
                      <rect width={obstacle.width} height={obstacle.height} fill="#636363" stroke="#000" strokeWidth="4" rx="2"/>
                      <rect x="4" y="4" width={obstacle.width - 8} height={obstacle.height - 8} fill="#808080"/>
                      {/* Rivets */}
                      {Array.from({ length: Math.floor(obstacle.width / 30) }).map((_, i) => (
                        <circle key={i} cx={15 + i * 30} cy={obstacle.height / 2} r="3" fill="#4A4A4A" stroke="#000" strokeWidth="1.5"/>
                      ))}
                      {/* Caution stripes */}
                      <line x1="0" y1={obstacle.height - 4} x2={obstacle.width} y2={obstacle.height - 4} stroke="#FFD700" strokeWidth="2" strokeDasharray="10,10"/>
                    </>
                  )}
                  {levelData.theme === 'themepark' && (
                    <>
                      {/* Colorful themed platform */}
                      <rect width={obstacle.width} height={obstacle.height} fill="#FF6B9D" stroke="#000" strokeWidth="4" rx="4"/>
                      <rect x="4" y="4" width={obstacle.width - 8} height={obstacle.height - 8} fill="#FFB6C1"/>
                      {/* Polka dots */}
                      {Array.from({ length: Math.floor(obstacle.width / 25) }).map((_, i) => (
                        <circle key={i} cx={12 + i * 25} cy={obstacle.height / 2} r="4" fill="#FFF" opacity="0.6"/>
                      ))}
                      {/* Sparkles */}
                      <circle cx={obstacle.width / 4} cy="6" r="2" fill="#FFD93D"/>
                      <circle cx={obstacle.width * 0.75} cy="6" r="2" fill="#FFD93D"/>
                    </>
                  )}
                </svg>
              )}
              {obstacle.type === 'tree' && <Tree x={0} y={0} variant={obstacle.id.charCodeAt(0) % 2 === 0 ? 1 : 2} size={2.5} />}
              {obstacle.type === 'rock' && <Rock x={0} y={0} size="large" />}
              {obstacle.type === 'barrier' && <Barrier x={0} y={0} width={obstacle.width} height={obstacle.height} />}
            </div>
          ))}
        </div>

        {/* Player-built barriers */}
        {barriers.map(barrier => (
          <Barrier key={barrier.id} {...barrier} />
        ))}

        {/* Characters - on top of obstacles and environment */}
        <div style={{ position: 'absolute', zIndex: 20, left: 0, top: 0, width: '100%', height: '100%' }}>
          {levelData.theme === 'office' ? (
            /* Abogado in his Z4 convertible for office levels */
            <>
              <div style={{ position: 'absolute', left: avocadoPos.x - 55, top: avocadoPos.y - 10 }}>
                <Z4Convertible 
                  x={0} 
                  y={0} 
                  facing={avocadoFacing}
                />
              </div>
              <div 
                className="absolute bg-yellow-400 text-black px-3 py-1 rounded-full border-4 border-black whitespace-nowrap"
                style={{ 
                  left: `${avocadoPos.x + 20}px`, 
                  top: `${avocadoPos.y - 20}px`,
                  animation: 'bounce-in 0.5s ease-out'
                }}
              >
                <span className="font-black">ABOGADO</span>
              </div>
            </>
          ) : (
            <Character
              type="avocado"
              x={avocadoPos.x}
              y={avocadoPos.y}
              facing={avocadoFacing}
              isActive={true}
              expression={avocadoExpression}
              isMoving={isMoving}
              isJumping={isJumping}
            />
          )}
        </div>

        {/* Laptop overlay and Violet - same layer as characters */}
        <div style={{ position: 'absolute', zIndex: 20, left: 0, top: 0, width: '100%', height: '100%' }}>
          {isUsingLaptop && (
            <div
              className="absolute"
              style={{ left: `${avocadoPos.x + 20}px`, top: `${avocadoPos.y + 60}px`, animation: 'pop 0.5s ease-out infinite' }}
            >
              <svg width="50" height="35" viewBox="0 0 50 35">
                <rect x="5" y="5" width="40" height="25" fill="#2C3E50" stroke="#000" strokeWidth="3" rx="2"/>
                <rect x="8" y="8" width="34" height="19" fill="#3498DB"/>
                <rect x="0" y="30" width="50" height="5" fill="#34495E" stroke="#000" strokeWidth="3" rx="2"/>
                {/* Screen content */}
                <text x="25" y="20" textAnchor="middle" fill="#fff" fontSize="8">WORK</text>
              </svg>
              <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full border-3 border-black whitespace-nowrap" style={{ fontFamily: 'Impact, sans-serif' }}>
                IGNORING! 💼
              </div>
            </div>
          )}

          <Violet
            x={violetPos.x}
            y={violetPos.y}
            facing={violetFacing}
            state={violetState}
            isWagAttacking={isWagAttacking}
          />
        </div>
        
        {/* Particle Effects - above characters */}
        <div style={{ position: 'absolute', zIndex: 25, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          <ParticleEffects particles={particles} onParticleExpire={handleParticleExpire} />
        </div>
        
        {/* Action Text Effects - above particles */}
        <div style={{ position: 'absolute', zIndex: 30, left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          {actionTexts.map(actionText => (
            <ActionText
              key={actionText.id}
              x={actionText.x}
              y={actionText.y}
              text={actionText.text}
              type={actionText.type}
              onComplete={() => setActionTexts(prev => prev.filter(a => a.id !== actionText.id))}
            />
          ))}
        </div>
        
        {/* Clouds on TOP of everything - z-index 50 */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 50 }}>
          <Cloud x={GAME_WIDTH * 0.05} y={150} size="large" variant={2} />
          <Cloud x={GAME_WIDTH * 0.28} y={185} size="small" variant={3} />
          <Cloud x={GAME_WIDTH * 0.5} y={165} size="medium" variant={1} />
          <Cloud x={GAME_WIDTH * 0.72} y={195} size="small" variant={2} />
          <Cloud x={GAME_WIDTH * 0.88} y={155} size="medium" variant={3} />
        </div>
      </div>
      
      {/* Achievement Popup */}
      <AchievementPopup achievement={achievement} onDismiss={() => setAchievement(null)} />
    </div>
    </ScreenShake>
  );
}
