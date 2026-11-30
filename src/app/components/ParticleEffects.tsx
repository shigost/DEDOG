import { useEffect, useState } from 'react';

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

interface ParticleEffectsProps {
  particles: Particle[];
  onParticleExpire: (id: string) => void;
}

export function ParticleEffects({ particles, onParticleExpire }: ParticleEffectsProps) {
  return (
    <>
      {particles.map(particle => (
        <ParticleElement key={particle.id} particle={particle} onExpire={onParticleExpire} />
      ))}
    </>
  );
}

function ParticleElement({ particle, onExpire }: { particle: Particle; onExpire: (id: string) => void }) {
  const [pos, setPos] = useState({ x: particle.x, y: particle.y });
  const [opacity, setOpacity] = useState(1);
  const [rotation, setRotation] = useState(particle.rotation);

  useEffect(() => {
    const interval = setInterval(() => {
      setPos(prev => ({
        x: prev.x + particle.velocityX,
        y: prev.y + particle.velocityY,
      }));
      setRotation(prev => prev + 10);
      setOpacity(prev => Math.max(0, prev - 0.05));
    }, 50);

    const timeout = setTimeout(() => {
      onExpire(particle.id);
    }, particle.life);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      className="absolute pointer-events-none z-50"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        opacity,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      {particle.type === 'heart' && (
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill="#FF69B4"
            stroke="#000"
            strokeWidth="2"
          />
        </svg>
      )}
      {particle.type === 'star' && (
        <svg width="20" height="20" viewBox="0 0 20 20">
          <path
            d="M 10 2 L 11 8 L 18 10 L 11 12 L 10 18 L 9 12 L 2 10 L 9 8 Z"
            fill="#FFD700"
            stroke="#000"
            strokeWidth="1.5"
          />
        </svg>
      )}
      {particle.type === 'dust' && (
        <svg width="16" height="16" viewBox="0 0 16 16">
          <circle cx="8" cy="8" r="6" fill="#D3D3D3" opacity="0.6" />
        </svg>
      )}
      {particle.type === 'sparkle' && (
        <svg width="16" height="16" viewBox="0 0 16 16">
          <path
            d="M 8 1 L 9 7 L 15 8 L 9 9 L 8 15 L 7 9 L 1 8 L 7 7 Z"
            fill="#FFEB3B"
            stroke="#000"
            strokeWidth="1"
          />
        </svg>
      )}
      {particle.type === 'sweat' && (
        <svg width="12" height="16" viewBox="0 0 12 16">
          <path
            d="M 6 2 Q 2 6 2 10 Q 2 14 6 14 Q 10 14 10 10 Q 10 6 6 2 Z"
            fill="#87CEEB"
            stroke="#000"
            strokeWidth="2"
          />
        </svg>
      )}
      {particle.type === 'exclamation' && (
        <svg width="20" height="32" viewBox="0 0 20 32">
          <rect x="7" y="4" width="6" height="18" fill="#FF0000" stroke="#000" strokeWidth="2" rx="2" />
          <circle cx="10" cy="28" r="4" fill="#FF0000" stroke="#000" strokeWidth="2" />
        </svg>
      )}
    </div>
  );
}

let particleIdCounter = 0;

export function createParticles(
  x: number,
  y: number,
  type: Particle['type'],
  count: number = 5
): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${type}-${Date.now()}-${particleIdCounter++}-${i}`,
    x,
    y,
    type,
    velocityX: (Math.random() - 0.5) * 8,
    velocityY: -Math.random() * 6 - 2,
    life: 1000 + Math.random() * 500,
    rotation: Math.random() * 360,
  }));
}
