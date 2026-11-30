import { useState, useEffect } from 'react';

interface ButterflyProps {
  x: number;
  y: number;
  delay?: number;
}

export function Butterfly({ x: initialX, y: initialY, delay = 0 }: ButterflyProps) {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  const [isFleeing, setIsFleeing] = useState(false);
  const [flightPath, setFlightPath] = useState(0);

  useEffect(() => {
    let animationFrame: number;
    let lastTime = Date.now();
    const speed = 0.5;
    const fleeSpeed = 3;
    const fleeDistance = 150;

    const animate = () => {
      const currentTime = Date.now();
      const deltaTime = (currentTime - lastTime) / 16;
      lastTime = currentTime;

      setPosition((prev) => {
        let newX = prev.x;
        let newY = prev.y;

        // Check mouse distance
        const mouseX = (window as any).mouseX || -1000;
        const mouseY = (window as any).mouseY || -1000;
        const dx = mouseX - prev.x;
        const dy = mouseY - prev.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < fleeDistance && distance > 0) {
          // Flee from mouse
          setIsFleeing(true);
          const fleeX = -dx / distance;
          const fleeY = -dy / distance;
          newX += fleeX * fleeSpeed * deltaTime;
          newY += fleeY * fleeSpeed * deltaTime;
        } else {
          // Normal fluttering movement
          setIsFleeing(false);
          setFlightPath((prev) => prev + 0.02 * deltaTime);
          
          // Smooth sine wave movement
          newX += Math.sin(flightPath * 0.5) * speed * deltaTime;
          newY += Math.cos(flightPath * 0.3) * speed * deltaTime + Math.sin(flightPath * 0.8) * 0.3 * deltaTime;
        }

        // Keep butterfly on screen with some padding
        const padding = 50;
        if (newX < -padding) newX = window.innerWidth;
        if (newX > window.innerWidth + padding) newX = -padding;
        if (newY < -padding) newY = window.innerHeight - 100;
        if (newY > window.innerHeight - 100) newY = -padding;

        return { x: newX, y: newY };
      });

      animationFrame = requestAnimationFrame(animate);
    };

    // Start animation after delay
    const timeout = setTimeout(() => {
      animate();
    }, delay * 1000);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(animationFrame);
    };
  }, [delay, flightPath]);

  // Track mouse position globally
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      (window as any).mouseX = e.clientX;
      (window as any).mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="absolute transition-transform duration-100 ease-out"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: `scale(${isFleeing ? 1.2 : 1})`,
      }}
    >
      <svg width="40" height="36" viewBox="0 0 40 36">
        {/* Top Left Wing */}
        <path
          d="M 20 18 Q 8 8 4 10 Q 0 12 2 16 Q 4 20 8 18 Q 14 16 20 18 Z"
          fill="#FF69B4"
          stroke="#000"
          strokeWidth="2.5"
          style={{ 
            transformOrigin: '20px 18px', 
            animation: 'butterfly-wing-top-left 0.2s ease-in-out infinite'
          }}
        />
        
        {/* Top Right Wing */}
        <path
          d="M 20 18 Q 32 8 36 10 Q 40 12 38 16 Q 36 20 32 18 Q 26 16 20 18 Z"
          fill="#FF1493"
          stroke="#000"
          strokeWidth="2.5"
          style={{ 
            transformOrigin: '20px 18px', 
            animation: 'butterfly-wing-top-right 0.2s ease-in-out infinite'
          }}
        />
        
        {/* Bottom Left Wing */}
        <path
          d="M 20 18 Q 10 24 6 28 Q 4 32 6 34 Q 10 36 14 32 Q 18 26 20 18 Z"
          fill="#FFB6C1"
          stroke="#000"
          strokeWidth="2.5"
          style={{ 
            transformOrigin: '20px 18px', 
            animation: 'butterfly-wing-bottom-left 0.2s ease-in-out infinite 0.1s'
          }}
        />
        
        {/* Bottom Right Wing */}
        <path
          d="M 20 18 Q 30 24 34 28 Q 36 32 34 34 Q 30 36 26 32 Q 22 26 20 18 Z"
          fill="#FF6B9D"
          stroke="#000"
          strokeWidth="2.5"
          style={{ 
            transformOrigin: '20px 18px', 
            animation: 'butterfly-wing-bottom-right 0.2s ease-in-out infinite 0.1s'
          }}
        />
        
        {/* Wing patterns/spots */}
        <circle cx="12" cy="14" r="2.5" fill="#FFD700" stroke="#000" strokeWidth="1.5"/>
        <circle cx="28" cy="14" r="2.5" fill="#FFD700" stroke="#000" strokeWidth="1.5"/>
        <circle cx="14" cy="26" r="2" fill="#FFF" stroke="#000" strokeWidth="1.5"/>
        <circle cx="26" cy="26" r="2" fill="#FFF" stroke="#000" strokeWidth="1.5"/>
        
        {/* Body */}
        <ellipse cx="20" cy="18" rx="2.5" ry="10" fill="#000"/>
        
        {/* Head */}
        <circle cx="20" cy="10" r="3" fill="#000"/>
        
        {/* Antennae */}
        <path 
          d="M 19 8 Q 17 4 16 2" 
          stroke="#000" 
          strokeWidth="1.5" 
          fill="none"
          strokeLinecap="round"
        />
        <path 
          d="M 21 8 Q 23 4 24 2" 
          stroke="#000" 
          strokeWidth="1.5" 
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="16" cy="2" r="1.5" fill="#FF69B4"/>
        <circle cx="24" cy="2" r="1.5" fill="#FF69B4"/>
      </svg>
    </div>
  );
}

interface FlowerProps {
  x: number;
  y: number;
  color?: string;
  size?: 'small' | 'medium' | 'large';
}

export function Flower({ x, y, color = '#FF69B4', size = 'medium' }: FlowerProps) {
  const sizes = {
    small: { width: 20, height: 24, petalR: 4 },
    medium: { width: 28, height: 32, petalR: 5 },
    large: { width: 36, height: 40, petalR: 6 },
  };
  
  const s = sizes[size];

  return (
    <div
      className="absolute"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        animation: 'gentle-sway 4s ease-in-out infinite',
      }}
    >
      <svg width={s.width} height={s.height} viewBox={`0 0 ${s.width} ${s.height}`}>
        {/* Stem */}
        <line 
          x1={s.width / 2} 
          y1={s.height / 2} 
          x2={s.width / 2} 
          y2={s.height} 
          stroke="#4ADE80" 
          strokeWidth="3"
          strokeLinecap="round"
        />
        
        {/* Leaf */}
        <ellipse 
          cx={s.width / 2 + 4} 
          cy={s.height * 0.7} 
          rx="4" 
          ry="6" 
          fill="#4ADE80" 
          stroke="#000" 
          strokeWidth="2"
          transform={`rotate(45 ${s.width / 2 + 4} ${s.height * 0.7})`}
        />
        
        {/* Petals */}
        <g transform={`translate(${s.width / 2}, ${s.height / 2})`}>
          {[0, 72, 144, 216, 288].map((angle) => (
            <circle
              key={angle}
              cx={Math.cos((angle * Math.PI) / 180) * s.petalR}
              cy={Math.sin((angle * Math.PI) / 180) * s.petalR}
              r={s.petalR}
              fill={color}
              stroke="#000"
              strokeWidth="2"
            />
          ))}
          
          {/* Center */}
          <circle cx="0" cy="0" r={s.petalR - 1} fill="#FFD700" stroke="#000" strokeWidth="2"/>
        </g>
      </svg>
    </div>
  );
}

interface BirdProps {
  startX: number;
  y: number;
  duration?: number;
}

export function Bird({ startX, y, duration = 8 }: BirdProps) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: `${startX}px`,
        top: `${y}px`,
        animation: `fly-across ${duration}s linear infinite`,
      }}
    >
      <svg width="32" height="20" viewBox="0 0 32 20">
        {/* Body */}
        <ellipse cx="16" cy="12" rx="8" ry="5" fill="#7C3AED" stroke="#000" strokeWidth="2"/>
        
        {/* Wings - animated */}
        <g style={{ animation: 'wing-beat 0.4s ease-in-out infinite' }}>
          {/* Left wing */}
          <path 
            d="M 8 12 Q 2 6 0 8 Q 2 14 8 12" 
            fill="#7C3AED" 
            stroke="#000" 
            strokeWidth="2"
          />
          {/* Right wing */}
          <path 
            d="M 24 12 Q 30 6 32 8 Q 30 14 24 12" 
            fill="#7C3AED" 
            stroke="#000" 
            strokeWidth="2"
          />
        </g>
        
        {/* Head */}
        <circle cx="20" cy="10" r="4" fill="#7C3AED" stroke="#000" strokeWidth="2"/>
        
        {/* Beak */}
        <path d="M 23 10 L 26 10 L 24 12 Z" fill="#FFA500" stroke="#000" strokeWidth="1.5"/>
        
        {/* Eye */}
        <circle cx="21" cy="9" r="1.5" fill="#000"/>
      </svg>
    </div>
  );
}

interface SparkleProps {
  x: number;
  y: number;
  delay?: number;
}

export function Sparkle({ x, y, delay = 0 }: SparkleProps) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        animation: `twinkle 2s ease-in-out infinite ${delay}s`,
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24">
        <path
          d="M 12 0 L 13 11 L 24 12 L 13 13 L 12 24 L 11 13 L 0 12 L 11 11 Z"
          fill="#FFD700"
          stroke="#FFF"
          strokeWidth="1"
          filter="drop-shadow(0 0 4px #FFD700)"
        />
      </svg>
    </div>
  );
}
