import { useState, useEffect } from 'react';
import { Character } from './Character';
import { Violet } from './Violet';
import { Barrier } from './Barrier';
import { Cloud, GrassTuft, Tree, Hill, Rock, Bush, RollingHills, Mountain, ForestTree } from './Environment';
import { ParticleEffects, createParticles } from './ParticleEffects';
import { ScreenShake } from './ScreenShake';
import { AchievementPopup } from './AchievementPopup';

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

interface GameVersusProps {
  onMainMenu: () => void;
}

export function GameVersus({ onMainMenu }: GameVersusProps) {
  // Responsive game bounds
  const GAME_WIDTH = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const GAME_HEIGHT = typeof window !== 'undefined' ? window.innerHeight : 720;
  const INITIAL_GROUND_Y = GAME_HEIGHT - 200;
  
  const [avocadoPos, setAvocadoPos] = useState<Position>({ x: 100, y: INITIAL_GROUND_Y });
  const [bananaPos, setBananaPos] = useState<Position>({ x: GAME_WIDTH - 300, y: INITIAL_GROUND_Y });
  const [violetPos, setVioletPos] = useState<Position>({ x: GAME_WIDTH - 250, y: INITIAL_GROUND_Y });
  const [avocadoFacing, setAvocadoFacing] = useState<'left' | 'right'>('right');
  const [bananaFacing, setBananaFacing] = useState<'left' | 'right'>('left');
  const [violetFacing, setVioletFacing] = useState<'left' | 'right'>('left');
  const [avocadoVelocityY, setAvocadoVelocityY] = useState(0);
  const [bananaVelocityY, setBananaVelocityY] = useState(0);
  const [violetVelocityY, setVioletVelocityY] = useState(0);
  const [avocadoJumping, setAvocadoJumping] = useState(false);
  const [bananaJumping, setBananaJumping] = useState(false);
  const [barriers, setBarriers] = useState<BarrierObj[]>([]);
  const [barriersRemaining, setBarriersRemaining] = useState(5);
  const [isAvocadoDistracted, setIsAvocadoDistracted] = useState(false);
  const [distractCooldown, setDistractCooldown] = useState(0);
  const [isUsingLaptop, setIsUsingLaptop] = useState(false);
  const [laptopCooldown, setLaptopCooldown] = useState(0);
  const [isWagAttacking, setIsWagAttacking] = useState(false);
  const [gameTime, setGameTime] = useState(0);
  const [wagAttacks, setWagAttacks] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<'avocado' | 'banana' | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isShaking, setIsShaking] = useState(false);
  const [achievement, setAchievement] = useState<{ id: string; title: string; description: string; icon: string } | null>(null);
  const [avocadoExpression, setAvocadoExpression] = useState<'happy' | 'worried' | 'focused' | 'scared' | 'confident'>('worried');
  const [bananaExpression, setBananaExpression] = useState<'happy' | 'worried' | 'focused' | 'scared' | 'confident'>('confident');
  const [avocadoMoving, setAvocadoMoving] = useState(false);
  const [bananaMoving, setBananaMoving] = useState(false);

  const GROUND_Y = GAME_HEIGHT - 200;
  const GRAVITY = 0.8;
  const JUMP_STRENGTH = -16;
  const MOVE_SPEED = 6;
  const BANANA_SPEED = 5;
  const LAPTOP_DURATION = 4000;
  const LAPTOP_COOLDOWN_TIME = 10;
  const DISTRACT_DURATION = 2500;
  const DISTRACT_COOLDOWN_TIME = 8;
  const WAG_ATTACK_DISTANCE = 60;
  const GAME_DURATION = 60;
  const WAG_ATTACK_WIN_THRESHOLD = 5;

  useEffect(() => {
    if (gameOver) return;
    const timer = setInterval(() => setGameTime(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, [gameOver]);

  useEffect(() => {
    if (gameTime >= GAME_DURATION && !gameOver) {
      setGameOver(true);
      setWinner('avocado');
      setAvocadoExpression('happy');
      setBananaExpression('worried');
      setParticles(prev => [...prev, ...createParticles(avocadoPos.x + 40, avocadoPos.y + 40, 'star', 20)]);
      setAchievement({ id: 'avocado-win', title: 'Survived!', description: 'Avocado outlasted Violet Violator!', icon: '🥑' });
    }
  }, [gameTime, gameOver]);

  useEffect(() => {
    if (wagAttacks >= WAG_ATTACK_WIN_THRESHOLD && !gameOver) {
      setGameOver(true);
      setWinner('banana');
      setBananaExpression('happy');
      setAvocadoExpression('scared');
      setParticles(prev => [...prev, ...createParticles(bananaPos.x + 32, bananaPos.y + 40, 'heart', 20)]);
      setAchievement({ id: 'banana-win', title: 'Love Wins!', description: 'Violet Violator showered Abogado with love!', icon: '🍌' });
    }
  }, [wagAttacks, gameOver]);

  useEffect(() => {
    if (gameOver) return;

    const keys: { [key: string]: boolean } = {};

    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = true;

      // Avocado controls (WASD)
      if (e.key.toLowerCase() === 'w' && !avocadoJumping && avocadoPos.y >= GROUND_Y - 5) {
        e.preventDefault();
        setAvocadoJumping(true);
        setAvocadoVelocityY(JUMP_STRENGTH);
        setAvocadoExpression('focused');
        setParticles(prev => [...prev, ...createParticles(avocadoPos.x + 40, avocadoPos.y + 100, 'dust', 4)]);
        setTimeout(() => setAvocadoExpression('worried'), 300);
      }

      if (e.key.toLowerCase() === 'e' && barriersRemaining > 0 && !isAvocadoDistracted) {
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
        setParticles(prev => [...prev, ...createParticles(newBarrier.x + 40, newBarrier.y, 'sparkle', 5)]);
        setTimeout(() => setAvocadoExpression('worried'), 500);
      }

      if (e.key.toLowerCase() === 'q' && laptopCooldown === 0 && !isUsingLaptop && !isAvocadoDistracted) {
        e.preventDefault();
        setIsUsingLaptop(true);
        setLaptopCooldown(LAPTOP_COOLDOWN_TIME);
        setAvocadoExpression('confident');
        setTimeout(() => {
          setIsUsingLaptop(false);
          setAvocadoExpression('worried');
        }, LAPTOP_DURATION);
      }

      // Banana controls (Arrow keys)
      if (e.key === 'ArrowUp' && !bananaJumping && bananaPos.y >= GROUND_Y - 5) {
        e.preventDefault();
        setBananaJumping(true);
        setBananaVelocityY(JUMP_STRENGTH);
        setBananaExpression('focused');
        setParticles(prev => [...prev, ...createParticles(bananaPos.x + 32, bananaPos.y + 100, 'dust', 4)]);
        setTimeout(() => setBananaExpression('confident'), 300);
      }

      if (e.key === 'ArrowDown' && distractCooldown === 0 && !isAvocadoDistracted) {
        e.preventDefault();
        setIsAvocadoDistracted(true);
        setDistractCooldown(DISTRACT_COOLDOWN_TIME);
        setAvocadoExpression('scared');
        setBananaExpression('happy');
        setParticles(prev => [...prev, ...createParticles(avocadoPos.x + 40, avocadoPos.y + 40, 'sweat', 6)]);
        setTimeout(() => {
          setIsAvocadoDistracted(false);
          setAvocadoExpression('worried');
          setBananaExpression('confident');
        }, DISTRACT_DURATION);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = false;
    };

    const gameLoop = setInterval(() => {
      // Avocado movement
      let newAvocadoX = avocadoPos.x;
      let newAvocadoY = avocadoPos.y;
      let newAvocadoVelY = avocadoVelocityY;

      const avocadoIsMoving = !isAvocadoDistracted && !isUsingLaptop && ((keys['a'] || keys['d']));
      setAvocadoMoving(avocadoIsMoving);

      if (!isAvocadoDistracted && !isUsingLaptop) {
        if (keys['a']) {
          newAvocadoX = Math.max(0, avocadoPos.x - MOVE_SPEED);
          setAvocadoFacing('left');
          if (Math.random() < 0.3) {
            setParticles(prev => [...prev, ...createParticles(avocadoPos.x + 40, avocadoPos.y + 100, 'dust', 2)]);
          }
        }
        if (keys['d']) {
          newAvocadoX = Math.min(GAME_WIDTH - 100, avocadoPos.x + MOVE_SPEED);
          setAvocadoFacing('right');
          if (Math.random() < 0.3) {
            setParticles(prev => [...prev, ...createParticles(avocadoPos.x + 40, avocadoPos.y + 100, 'dust', 2)]);
          }
        }
      }

      // Avocado gravity
      if (avocadoJumping || newAvocadoY < GROUND_Y) {
        newAvocadoVelY += GRAVITY;
        newAvocadoY += newAvocadoVelY;
        if (newAvocadoY >= GROUND_Y) {
          newAvocadoY = GROUND_Y;
          newAvocadoVelY = 0;
          setAvocadoJumping(false);
        }
      }

      setAvocadoPos({ x: newAvocadoX, y: newAvocadoY });
      setAvocadoVelocityY(newAvocadoVelY);

      // Banana movement
      let newBananaX = bananaPos.x;
      let newBananaY = bananaPos.y;
      let newBananaVelY = bananaVelocityY;

      const bananaIsMoving = (keys['arrowleft'] || keys['arrowright']);
      setBananaMoving(bananaIsMoving);

      if (keys['arrowleft']) {
        newBananaX = Math.max(0, bananaPos.x - BANANA_SPEED);
        setBananaFacing('left');
        if (Math.random() < 0.3) {
          setParticles(prev => [...prev, ...createParticles(bananaPos.x + 32, bananaPos.y + 100, 'dust', 2)]);
        }
      }
      if (keys['arrowright']) {
        newBananaX = Math.min(GAME_WIDTH - 100, bananaPos.x + BANANA_SPEED);
        setBananaFacing('right');
        if (Math.random() < 0.3) {
          setParticles(prev => [...prev, ...createParticles(bananaPos.x + 32, bananaPos.y + 100, 'dust', 2)]);
        }
      }

      // Banana gravity
      if (bananaJumping || newBananaY < GROUND_Y) {
        newBananaVelY += GRAVITY;
        newBananaY += newBananaVelY;
        if (newBananaY >= GROUND_Y) {
          newBananaY = GROUND_Y;
          newBananaVelY = 0;
          setBananaJumping(false);
        }
      }

      setBananaPos({ x: newBananaX, y: newBananaY });
      setBananaVelocityY(newBananaVelY);

      // Violet Violator AI - follows Abogado or Alyssa if distracted
      let targetX = isAvocadoDistracted ? newBananaX : newAvocadoX;
      let targetY = isAvocadoDistracted ? newBananaY : newAvocadoY;

      if (!isUsingLaptop || isAvocadoDistracted) {
        const dx = targetX - violetPos.x;
        const dy = targetY - violetPos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > WAG_ATTACK_DISTANCE) {
          let speed = 4;
          if (distance > 300) speed *= 1.2;

          let newVioletX = violetPos.x + (dx / distance) * speed;
          
          // Violet Violator can jump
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
              if (violetVelocityY === 0) {
                setVioletVelocityY(-14);
              }
              break;
            }
          }

          if (!blocked) {
            setVioletPos(prev => ({ ...prev, x: newVioletX }));
            setVioletFacing(dx < 0 ? 'left' : 'right');
          }
        } else if (!isWagAttacking && !isAvocadoDistracted) {
          // WAG ATTACK!
          setIsWagAttacking(true);
          setWagAttacks(prev => prev + 1);
          setAvocadoExpression('scared');
          
          // Screen shake
          setIsShaking(true);
          setTimeout(() => setIsShaking(false), 500);
          
          // Heart particles
          setParticles(prev => [...prev, ...createParticles(violetPos.x + 50, violetPos.y + 40, 'heart', 8)]);
          
          if (wagAttacks + 1 === 3) {
            setAchievement({ id: 'halfway', title: 'Halfway There!', description: '3 wag attacks!', icon: '💖' });
          }
          
          setTimeout(() => {
            setIsWagAttacking(false);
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
    }, 1000 / 60);

    const cooldownTimer = setInterval(() => {
      setLaptopCooldown(prev => Math.max(0, prev - 1));
      setDistractCooldown(prev => Math.max(0, prev - 1));
    }, 1000);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      clearInterval(gameLoop);
      clearInterval(cooldownTimer);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [avocadoPos, bananaPos, violetPos, avocadoVelocityY, bananaVelocityY, violetVelocityY, avocadoJumping, bananaJumping, barriers, barriersRemaining, isAvocadoDistracted, isUsingLaptop, isWagAttacking, gameOver]);

  const timePercent = (gameTime / GAME_DURATION) * 100;
  const wagPercent = (wagAttacks / WAG_ATTACK_WIN_THRESHOLD) * 100;

  const handleParticleExpire = (id: string) => {
    setParticles(prev => prev.filter(p => p.id !== id));
  };

  return (
    <ScreenShake intensity={15} duration={500} isShaking={isShaking}>
      <div className="min-h-screen w-screen bg-gradient-to-b from-sky-400 via-sky-300 to-green-300 overflow-hidden relative">
        {/* Sky with varied clouds (1, 2, or 3 puffs) - spread out more */}
        <div className="absolute inset-0 pointer-events-none">
          <Cloud x={GAME_WIDTH * 0.08} y={70} size="large" variant={2} />
          <Cloud x={GAME_WIDTH * 0.32} y={95} size="small" variant={3} />
          <Cloud x={GAME_WIDTH * 0.55} y={60} size="medium" variant={1} />
          <Cloud x={GAME_WIDTH * 0.78} y={105} size="small" variant={2} />
        </div>

        {/* UI Header */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-600 to-purple-500 border-b-6 border-black p-4 z-20 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-white text-2xl" style={{ fontFamily: 'Impact, sans-serif', textShadow: '2px 2px 0 #000' }}>
                ⚔️ VERSUS MODE
              </h2>
              <p className="text-purple-200">Avocado vs Banana+Violet Violator!</p>
            </div>
            <div className="flex gap-4 items-center">
              <div className="bg-white border-4 border-black px-4 py-2 rounded-xl shadow-lg">
                <div className="text-purple-900" style={{ fontFamily: 'Impact, sans-serif' }}>
                  ⏱️ {gameTime}s / {GAME_DURATION}s
                </div>
              </div>
              <div className="bg-red-500 border-4 border-black px-4 py-2 rounded-xl shadow-lg">
                <div className="text-white" style={{ fontFamily: 'Impact, sans-serif' }}>
                  💥 Wags: {wagAttacks} / {WAG_ATTACK_WIN_THRESHOLD}
                </div>
              </div>
              <button
                onClick={onMainMenu}
                className="bg-yellow-400 hover:bg-yellow-500 border-4 border-black px-4 py-2 rounded-xl transition-all hover:-translate-y-1 shadow-lg"
                style={{ fontFamily: 'Impact, sans-serif' }}
              >
                MENU
              </button>
            </div>
          </div>
          
          {/* Dual progress bars */}
          <div className="mt-3 space-y-2">
            <div>
              <div className="flex items-center justify-between text-white text-sm mb-1">
                <span>🥑 Avocado Survival</span>
                <span>{GAME_DURATION - gameTime}s left</span>
              </div>
              <div className="w-full bg-white border-4 border-black rounded-full h-4 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-1000"
                  style={{ width: `${timePercent}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-white text-sm mb-1">
                <span>🍌 Banana+Violet Violator Progress</span>
                <span>{wagAttacks}/{WAG_ATTACK_WIN_THRESHOLD} wags</span>
              </div>
              <div className="w-full bg-white border-4 border-black rounded-full h-4 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-pink-400 to-pink-600 transition-all duration-1000"
                  style={{ width: `${wagPercent}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls HUD */}
        <div className="absolute top-36 left-4 right-4 flex justify-between z-10">
          {/* Avocado controls */}
          <div className="bg-white border-6 border-black rounded-2xl p-4 shadow-2xl" style={{ animation: 'slide-in 0.5s ease-out' }}>
            <h3 className="text-green-900 mb-3" style={{ fontFamily: 'Impact, sans-serif' }}>
              🥑 PLAYER 1 - ABOGADO
            </h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span>🧱</span>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div 
                      key={i}
                      className={`w-4 h-4 border-2 border-black rounded ${i < barriersRemaining ? 'bg-amber-600' : 'bg-gray-300'}`}
                    ></div>
                  ))}
                </div>
                <span className="text-xs bg-black text-white px-1 rounded">E</span>
              </div>
              <div className="flex items-center gap-2">
                <span>💻</span>
                <div className={`w-20 h-4 border-2 border-black rounded ${laptopCooldown > 0 ? 'bg-gray-400' : 'bg-green-500'}`}>
                  {laptopCooldown > 0 && <div className="text-xs text-center">{laptopCooldown}s</div>}
                </div>
                <span className="text-xs bg-black text-white px-1 rounded">Q</span>
              </div>
              <div className="text-xs mt-2 space-y-1">
                <div>WASD - Move & Jump</div>
              </div>
            </div>
          </div>

          {/* Banana controls */}
          <div className="bg-white border-6 border-black rounded-2xl p-4 shadow-2xl" style={{ animation: 'slide-in 0.5s ease-out 0.1s' }}>
            <h3 className="text-pink-900 mb-3" style={{ fontFamily: 'Impact, sans-serif' }}>
              🍌 PLAYER 2 - ALYSSA
            </h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span>✨</span>
                <div className={`w-20 h-4 border-2 border-black rounded ${distractCooldown > 0 ? 'bg-gray-400' : 'bg-pink-500'}`}>
                  {distractCooldown > 0 && <div className="text-xs text-center">{distractCooldown}s</div>}
                </div>
                <span className="text-xs bg-black text-white px-1 rounded">↓</span>
              </div>
              <div className="text-xs mt-2 space-y-1">
                <div>Arrow Keys - Move</div>
                <div>↑ - Jump</div>
                <div>↓ - Distract Abogado!</div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Over Screen */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-30">
            <div 
              className={`${winner === 'avocado' ? 'bg-gradient-to-br from-green-300 to-green-400' : 'bg-gradient-to-br from-pink-300 to-pink-400'} border-8 border-black rounded-3xl p-10 text-center shadow-2xl max-w-lg`}
              style={{ animation: 'bounce-in 0.6s ease-out' }}
            >
              <h2 className="text-6xl text-purple-900 mb-4" style={{ fontFamily: 'Impact, sans-serif', textShadow: '3px 3px 0 #fff' }}>
                {winner === 'avocado' ? '🥑 AVOCADO WINS!' : '🍌 BANANA WINS!'}
              </h2>
              <p className="text-3xl text-purple-800 mb-2">
                {winner === 'avocado' ? 'Survived the Love Attack!' : 'Love Conquers All!'}
              </p>
              <p className="text-xl text-purple-700 mb-6">
                {wagAttacks} Wag Attacks • {gameTime}s Survived
              </p>
              <div className="flex gap-4 justify-center">
                <button 
                  onClick={onMainMenu}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl border-4 border-black text-xl transition-all hover:-translate-y-1"
                  style={{ fontFamily: 'Impact, sans-serif' }}
                >
                  MENU
                </button>
                <button 
                  onClick={() => window.location.reload()}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl border-4 border-black text-xl transition-all hover:-translate-y-1"
                  style={{ fontFamily: 'Impact, sans-serif' }}
                >
                  REMATCH
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Game World */}
        <div className="relative h-screen w-screen overflow-hidden">
          {/* Sky background */}
          <div className="absolute inset-0 bg-gradient-to-b from-sky-400 to-sky-200 pointer-events-none"></div>
          
          {/* Mountains at horizon - furthest back, taller */}
          <Mountain x={GAME_WIDTH * -0.05} width={GAME_WIDTH * 0.25} height={280} color="#9AA5B8" snowCap={true} />
          <Mountain x={GAME_WIDTH * 0.18} width={GAME_WIDTH * 0.23} height={260} color="#8E9AAF" snowCap={true} />
          <Mountain x={GAME_WIDTH * 0.38} width={GAME_WIDTH * 0.28} height={300} color="#9AA5B8" snowCap={true} />
          <Mountain x={GAME_WIDTH * 0.62} width={GAME_WIDTH * 0.24} height={270} color="#8E9AAF" snowCap={true} />
          <Mountain x={GAME_WIDTH * 0.82} width={GAME_WIDTH * 0.26} height={290} color="#9AA5B8" snowCap={true} />
          
          {/* Multi-layered hills for depth - MUCH TALLER */}
          {/* Far distant hills - lightest green */}
          <Hill x={GAME_WIDTH * -0.1} width={GAME_WIDTH * 0.35} height={520} color="#A8D08D" />
          <Hill x={GAME_WIDTH * 0.2} width={GAME_WIDTH * 0.38} height={540} color="#B4D7A8" />
          <Hill x={GAME_WIDTH * 0.5} width={GAME_WIDTH * 0.35} height={530} color="#A8D08D" />
          <Hill x={GAME_WIDTH * 0.8} width={GAME_WIDTH * 0.4} height={525} color="#B4D7A8" />
          
          {/* Mid-distant hills - medium green */}
          <Hill x={GAME_WIDTH * -0.13} width={GAME_WIDTH * 0.38} height={600} color="#93C47D" />
          <Hill x={GAME_WIDTH * 0.23} width={GAME_WIDTH * 0.4} height={620} color="#9CCC65" />
          <Hill x={GAME_WIDTH * 0.53} width={GAME_WIDTH * 0.38} height={610} color="#93C47D" />
          <Hill x={GAME_WIDTH * 0.83} width={GAME_WIDTH * 0.41} height={605} color="#9CCC65" />
          
          {/* Near-distant hills - darker green */}
          <Hill x={GAME_WIDTH * -0.08} width={GAME_WIDTH * 0.33} height={660} color="#7CB342" />
          <Hill x={GAME_WIDTH * 0.25} width={GAME_WIDTH * 0.35} height={680} color="#8BC34A" />
          <Hill x={GAME_WIDTH * 0.55} width={GAME_WIDTH * 0.34} height={670} color="#7CB342" />
          <Hill x={GAME_WIDTH * 0.85} width={GAME_WIDTH * 0.36} height={665} color="#8BC34A" />
          
          {/* Forest layer - behind main trees */}
          <ForestTree x={GAME_WIDTH * 0.08} y={GROUND_Y - 350} variant={1} />
          <ForestTree x={GAME_WIDTH * 0.15} y={GROUND_Y - 370} variant={2} />
          <ForestTree x={GAME_WIDTH * 0.23} y={GROUND_Y - 340} variant={3} />
          <ForestTree x={GAME_WIDTH * 0.32} y={GROUND_Y - 365} variant={1} />
          <ForestTree x={GAME_WIDTH * 0.42} y={GROUND_Y - 345} variant={2} />
          <ForestTree x={GAME_WIDTH * 0.52} y={GROUND_Y - 375} variant={3} />
          <ForestTree x={GAME_WIDTH * 0.61} y={GROUND_Y - 350} variant={1} />
          <ForestTree x={GAME_WIDTH * 0.7} y={GROUND_Y - 360} variant={2} />
          <ForestTree x={GAME_WIDTH * 0.78} y={GROUND_Y - 345} variant={3} />
          <ForestTree x={GAME_WIDTH * 0.87} y={GROUND_Y - 370} variant={1} />
          <ForestTree x={GAME_WIDTH * 0.95} y={GROUND_Y - 355} variant={2} />

          {/* Environmental decorations - MUCH LARGER! */}
          <Tree x={GAME_WIDTH * 0.12} y={GROUND_Y - 300} variant={1} size={2.5} />
          <Tree x={GAME_WIDTH * 0.68} y={GROUND_Y - 275} variant={2} size={2.5} />
          <Bush x={GAME_WIDTH * 0.33} y={GROUND_Y - 125} size={2.5} />
          <Bush x={GAME_WIDTH * 0.78} y={GROUND_Y - 125} size={2.5} />
          <Rock x={GAME_WIDTH * 0.25} y={GROUND_Y - 35} size="medium" />
          <Rock x={GAME_WIDTH * 0.55} y={GROUND_Y - 25} size="small" />

          {/* Grass tufts - larger */}
          <GrassTuft x={GAME_WIDTH * 0.1} y={GROUND_Y + 30} size={2} />
          <GrassTuft x={GAME_WIDTH * 0.2} y={GROUND_Y + 40} size={1.5} />
          <GrassTuft x={GAME_WIDTH * 0.4} y={GROUND_Y + 35} size={2} />
          <GrassTuft x={GAME_WIDTH * 0.6} y={GROUND_Y + 40} size={1.8} />
          <GrassTuft x={GAME_WIDTH * 0.75} y={GROUND_Y + 38} size={2.2} />
          <GrassTuft x={GAME_WIDTH * 0.9} y={GROUND_Y + 35} size={1.7} />

          {/* Ground */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-green-600 border-t-6 border-black"></div>

          {/* Barriers */}
          {barriers.map(barrier => (
            <Barrier key={barrier.id} {...barrier} />
          ))}

          {/* Characters */}
          <Character
            type="avocado"
            x={avocadoPos.x}
            y={avocadoPos.y}
            facing={avocadoFacing}
            isActive={true}
            expression={avocadoExpression}
            isMoving={avocadoMoving}
            isJumping={avocadoJumping}
          />

          {/* Laptop overlay */}
          {isUsingLaptop && (
            <div
              className="absolute"
              style={{ left: `${avocadoPos.x + 20}px`, top: `${avocadoPos.y + 60}px`, animation: 'pop 0.5s ease-out infinite' }}
            >
              <svg width="50" height="35" viewBox="0 0 50 35">
                <rect x="5" y="5" width="40" height="25" fill="#2C3E50" stroke="#000" strokeWidth="3" rx="2"/>
                <rect x="8" y="8" width="34" height="19" fill="#3498DB"/>
                <rect x="0" y="30" width="50" height="5" fill="#34495E" stroke="#000" strokeWidth="3" rx="2"/>
                <text x="25" y="20" textAnchor="middle" fill="#fff" fontSize="8">WORK</text>
              </svg>
              <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full border-3 border-black whitespace-nowrap" style={{ fontFamily: 'Impact, sans-serif' }}>
                IGNORING! 💼
              </div>
            </div>
          )}

          <Character
            type="banana"
            x={bananaPos.x}
            y={bananaPos.y}
            facing={bananaFacing}
            isActive={true}
            expression={bananaExpression}
            isMoving={bananaMoving}
            isJumping={bananaJumping}
          />

          {/* Distraction effect */}
          {isAvocadoDistracted && (
            <div
              className="absolute"
              style={{ left: `${avocadoPos.x + 20}px`, top: `${avocadoPos.y - 30}px`, animation: 'wiggle 0.3s ease-in-out infinite' }}
            >
              <svg width="60" height="60" viewBox="0 0 60 60">
                {Array.from({ length: 5 }).map((_, i) => (
                  <circle 
                    key={i}
                    cx="30" 
                    cy="30" 
                    r={10 + i * 8} 
                    fill="none" 
                    stroke="#FFD700" 
                    strokeWidth="3"
                    opacity={0.6 - i * 0.1}
                  />
                ))}
              </svg>
            </div>
          )}

          <Violet
            x={violetPos.x}
            y={violetPos.y}
            facing={violetFacing}
            state={isWagAttacking ? 'wagging' : 'chasing'}
            isWagAttacking={isWagAttacking}
          />

          {/* Particle Effects */}
          <ParticleEffects particles={particles} onParticleExpire={handleParticleExpire} />
          
          {/* Clouds on TOP of everything - spread out more with varied puff counts */}
          <div className="absolute inset-0 pointer-events-none">
            <Cloud x={GAME_WIDTH * 0.05} y={50} size="large" variant={2} />
            <Cloud x={GAME_WIDTH * 0.28} y={85} size="small" variant={3} />
            <Cloud x={GAME_WIDTH * 0.5} y={65} size="medium" variant={1} />
            <Cloud x={GAME_WIDTH * 0.72} y={95} size="small" variant={2} />
            <Cloud x={GAME_WIDTH * 0.88} y={55} size="medium" variant={3} />
          </div>
        </div>

        {/* Achievement Popup */}
        <AchievementPopup achievement={achievement} onDismiss={() => setAchievement(null)} />
      </div>
    </ScreenShake>
  );
}
