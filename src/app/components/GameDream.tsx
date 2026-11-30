import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Character } from './Character';
import { Violet } from './Violet';
import { AvocadoPit } from './AvocadoPit';
import { Explosion } from './Explosion';

interface Projectile {
  id: number;
  x: number;
  y: number;
  direction: 'left' | 'right';
  velocityX: number;
}

interface ExplosionEffect {
  id: number;
  x: number;
  y: number;
}

interface GameDreamProps {
  onExit: () => void;
  onComplete?: (score: number) => void;
  isAdventureMode?: boolean;
}

export function GameDream({ onExit, onComplete, isAdventureMode = false }: GameDreamProps) {
  const [abogadoX, setAbogadoX] = useState(400);
  const [abogadoY, setAbogadoY] = useState(450);
  const [abogadoFacing, setAbogadoFacing] = useState<'left' | 'right'>('right');
  const [violetX, setVioletX] = useState(200);
  const [violetY, setVioletY] = useState(450);
  const [violetFacing, setVioletFacing] = useState<'left' | 'right'>('right');
  const [violetState, setVioletState] = useState<'chasing' | 'distracted' | 'wagging'>('chasing');
  
  const [projectiles, setProjectiles] = useState<Projectile[]>([]);
  const [explosions, setExplosions] = useState<ExplosionEffect[]>([]);
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameOver, setGameOver] = useState(false);
  const [screenShakeOffset, setScreenShakeOffset] = useState({ x: 0, y: 0 });
  
  const projectileIdRef = useRef(0);
  const explosionIdRef = useRef(0);
  const lastShotTime = useRef(0);
  const keysPressed = useRef<Set<string>>(new Set());

  // Dreamy background colors
  const dreamColors = [
    'from-purple-400 via-pink-300 to-blue-300',
    'from-blue-400 via-purple-300 to-pink-300',
    'from-pink-400 via-purple-300 to-blue-300',
  ];
  const [bgColorIndex, setBgColorIndex] = useState(0);

  // Timer
  useEffect(() => {
    if (gameOver) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameOver(true);
          // Trigger completion callback if in adventure mode
          if (isAdventureMode && onComplete) {
            setTimeout(() => {
              onComplete(score);
            }, 100);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [gameOver, isAdventureMode, onComplete, score]);

  // Background color cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setBgColorIndex(prev => (prev + 1) % dreamColors.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current.add(e.key.toLowerCase());
      
      // Shoot with spacebar
      if (e.key === ' ' && !gameOver) {
        e.preventDefault();
        shootPit();
      }
    };
    
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.key.toLowerCase());
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameOver, abogadoFacing, abogadoX, abogadoY]);

  // Shoot projectile
  const shootPit = useCallback(() => {
    const now = Date.now();
    if (now - lastShotTime.current < 300) return; // Rate limit
    
    lastShotTime.current = now;
    const pitSpeed = 8;
    
    setProjectiles(prev => [...prev, {
      id: projectileIdRef.current++,
      x: abogadoX + (abogadoFacing === 'right' ? 40 : -20),
      y: abogadoY + 20,
      direction: abogadoFacing,
      velocityX: abogadoFacing === 'right' ? pitSpeed : -pitSpeed,
    }]);
  }, [abogadoX, abogadoY, abogadoFacing]);

  // Game loop
  useEffect(() => {
    if (gameOver) return;
    
    const gameLoop = setInterval(() => {
      const speed = 4;
      
      // Move Abogado
      if (keysPressed.current.has('a') || keysPressed.current.has('arrowleft')) {
        setAbogadoX(prev => Math.max(20, prev - speed));
        setAbogadoFacing('left');
      }
      if (keysPressed.current.has('d') || keysPressed.current.has('arrowright')) {
        setAbogadoX(prev => Math.min(760, prev + speed));
        setAbogadoFacing('right');
      }
      if (keysPressed.current.has('w') || keysPressed.current.has('arrowup')) {
        setAbogadoY(prev => Math.max(20, prev - speed));
      }
      if (keysPressed.current.has('s') || keysPressed.current.has('arrowdown')) {
        setAbogadoY(prev => Math.min(550, prev + speed));
      }
      
      // Move Violet (tries to chase Abogado but slower)
      setVioletX(prev => {
        const diff = abogadoX - prev;
        if (Math.abs(diff) < 5) return prev;
        const move = diff > 0 ? 2 : -2;
        setVioletFacing(diff > 0 ? 'right' : 'left');
        return prev + move;
      });
      
      setVioletY(prev => {
        const diff = abogadoY - prev;
        if (Math.abs(diff) < 5) return prev;
        return prev + (diff > 0 ? 2 : -2);
      });
      
      // Update projectiles
      setProjectiles(prev => {
        return prev.map(proj => ({
          ...proj,
          x: proj.x + proj.velocityX,
        })).filter(proj => proj.x > -50 && proj.x < 850);
      });
      
      // Check collisions
      setProjectiles(prev => {
        const remaining: Projectile[] = [];
        
        prev.forEach(proj => {
          const dx = proj.x - violetX;
          const dy = proj.y - violetY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 40) {
            // Hit!
            setExplosions(expl => [...expl, {
              id: explosionIdRef.current++,
              x: proj.x,
              y: proj.y,
            }]);
            setHits(h => h + 1);
            setScore(s => s + 100);
            // Screen shake
            const shakeDuration = 200;
            const shakeStart = Date.now();
            const shakeInterval = setInterval(() => {
              const elapsed = Date.now() - shakeStart;
              if (elapsed > shakeDuration) {
                setScreenShakeOffset({ x: 0, y: 0 });
                clearInterval(shakeInterval);
              } else {
                const intensity = 8 * (1 - elapsed / shakeDuration);
                setScreenShakeOffset({
                  x: (Math.random() - 0.5) * intensity * 2,
                  y: (Math.random() - 0.5) * intensity * 2,
                });
              }
            }, 30);
            setVioletState('distracted');
            setTimeout(() => setVioletState('chasing'), 1000);
          } else {
            remaining.push(proj);
          }
        });
        
        return remaining;
      });
    }, 1000 / 60);
    
    return () => clearInterval(gameLoop);
  }, [gameOver, abogadoX, abogadoY, violetX, violetY]);

  const handleRestart = () => {
    setAbogadoX(400);
    setAbogadoY(450);
    setVioletX(200);
    setVioletY(450);
    setProjectiles([]);
    setExplosions([]);
    setScore(0);
    setHits(0);
    setTimeLeft(60);
    setGameOver(false);
    setVioletState('chasing');
  };

  return (
    <div 
      className="relative w-full h-screen overflow-hidden"
      style={{
        transform: `translate(${screenShakeOffset.x}px, ${screenShakeOffset.y}px)`,
        transition: 'transform 0.03s',
      }}
    >
      <div className={`relative w-full h-full bg-gradient-to-br ${dreamColors[bgColorIndex]} transition-all duration-3000`}>
        {/* Dreamy stars and sparkles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20">
                <path 
                  d="M 10 2 L 11 9 L 18 10 L 11 11 L 10 18 L 9 11 L 2 10 L 9 9 Z" 
                  fill="#FFF" 
                  opacity="0.6"
                  stroke="#FFD700"
                  strokeWidth="1"
                />
              </svg>
            </div>
          ))}
        </div>

        {/* Dream clouds */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute opacity-20"
              style={{
                left: `${i * 25}%`,
                top: `${20 + i * 15}%`,
                animation: `float ${5 + i}s ease-in-out infinite`,
              }}
            >
              <svg width="120" height="60" viewBox="0 0 120 60">
                <ellipse cx="30" cy="40" rx="25" ry="20" fill="#FFF"/>
                <ellipse cx="60" cy="35" rx="30" ry="25" fill="#FFF"/>
                <ellipse cx="90" cy="40" rx="25" ry="20" fill="#FFF"/>
              </svg>
            </div>
          ))}
        </div>

        {/* HUD */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50">
          <div className="bg-white/90 backdrop-blur-sm px-8 py-4 rounded-full border-4 border-black shadow-lg">
            <div className="flex items-center gap-8">
              <div className="text-center">
                <div className="text-sm opacity-70">Score</div>
                <div className="text-2xl font-black">{score}</div>
              </div>
              <div className="text-center">
                <div className="text-sm opacity-70">Hits</div>
                <div className="text-2xl font-black text-orange-500">{hits}</div>
              </div>
              <div className="text-center">
                <div className="text-sm opacity-70">Time</div>
                <div className={`text-2xl font-black ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : ''}`}>
                  {timeLeft}s
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dream Title */}
        <div className="absolute top-4 left-4 z-40">
          <div className="bg-purple-500/90 backdrop-blur-sm px-6 py-3 rounded-full border-4 border-black">
            <h2 className="text-xl font-black text-white">✨ DREAM LEVEL ✨</h2>
          </div>
        </div>

        {/* Instructions */}
        {!gameOver && timeLeft > 55 && (
          <div className="absolute top-28 left-1/2 transform -translate-x-1/2 z-40">
            <div className="bg-yellow-400 px-6 py-3 rounded-lg border-4 border-black animate-bounce">
              <p className="font-black text-center">WASD/Arrows to Move • SPACE to Shoot!</p>
            </div>
          </div>
        )}

        {/* Game Area */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative" style={{ width: '800px', height: '600px' }}>
            {/* Ground */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-purple-600/40 to-transparent rounded-t-3xl border-t-4 border-purple-400"/>
            
            {/* Characters */}
            <Character
              type="avocado"
              x={abogadoX}
              y={abogadoY}
              facing={abogadoFacing}
              isActive={true}
              expression="confident"
              isMoving={keysPressed.current.size > 0}
            />
            
            <Violet
              x={violetX}
              y={violetY}
              facing={violetFacing}
              state={violetState}
            />
            
            {/* Projectiles */}
            {projectiles.map(proj => (
              <AvocadoPit
                key={proj.id}
                x={proj.x}
                y={proj.y}
                direction={proj.direction}
              />
            ))}
            
            {/* Explosions */}
            {explosions.map(expl => (
              <Explosion
                key={expl.id}
                x={expl.x}
                y={expl.y}
                onComplete={() => {
                  setExplosions(prev => prev.filter(e => e.id !== expl.id));
                }}
              />
            ))}
          </div>
        </div>

        {/* Game Over Screen */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-12 rounded-3xl border-8 border-black shadow-2xl text-center max-w-md">
              <h2 className="text-5xl font-black mb-4 text-purple-600">
                {isAdventureMode ? 'Level Complete!' : 'Dream Over!'}
              </h2>
              <div className="space-y-3 mb-8">
                <p className="text-3xl font-black">Score: {score}</p>
                <p className="text-2xl font-black text-orange-500">Total Hits: {hits}</p>
                <p className="text-xl opacity-70">
                  {hits >= 20 ? '🌟 Amazing Dream! 🌟' :
                   hits >= 10 ? '✨ Good Dream! ✨' :
                   '💤 Sweet Dreams! 💤'}
                </p>
              </div>
              <div className="flex gap-4 justify-center">
                {!isAdventureMode && (
                  <button
                    onClick={handleRestart}
                    className="px-8 py-4 bg-purple-500 hover:bg-purple-600 text-white font-black text-xl rounded-full border-4 border-black shadow-lg transition-transform hover:scale-105"
                  >
                    Dream Again
                  </button>
                )}
                <button
                  onClick={onExit}
                  className="px-8 py-4 bg-gray-400 hover:bg-gray-500 text-white font-black text-xl rounded-full border-4 border-black shadow-lg transition-transform hover:scale-105"
                >
                  {isAdventureMode ? 'Continue' : 'Wake Up'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Exit Button */}
        {!gameOver && !isAdventureMode && (
          <button
            onClick={onExit}
            className="absolute top-4 right-4 z-50 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-black rounded-full border-4 border-black shadow-lg transition-transform hover:scale-105"
          >
            Wake Up
          </button>
        )}
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}
