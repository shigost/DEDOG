import { useEffect, useState } from 'react';

interface SoundEffectProps {
  type: 'boing' | 'whoosh' | 'thud' | 'sparkle' | 'wag' | 'bark';
  x: number;
  y: number;
  onComplete: () => void;
}

export function SoundEffect({ type, x, y, onComplete }: SoundEffectProps) {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setOpacity(prev => prev - 0.1);
    }, 50);

    const timeout = setTimeout(() => {
      onComplete();
    }, 500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  const sounds = {
    boing: { text: 'BOING!', color: '#FFD700', fontSize: '24px' },
    whoosh: { text: 'WHOOSH!', color: '#87CEEB', fontSize: '20px' },
    thud: { text: 'THUD!', color: '#8B4513', fontSize: '22px' },
    sparkle: { text: '✨ SPARKLE!', color: '#FF69B4', fontSize: '18px' },
    wag: { text: 'WAG WAG!', color: '#FF1493', fontSize: '26px' },
    bark: { text: 'WOOF!', color: '#000', fontSize: '20px' },
  };

  const sound = sounds[type];

  return (
    <div
      className="absolute pointer-events-none z-50"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        opacity,
        transform: `translateY(-${(1 - opacity) * 30}px) rotate(${(1 - opacity) * 10}deg)`,
        transition: 'all 0.05s',
      }}
    >
      <div
        style={{
          fontFamily: 'Impact, sans-serif',
          fontSize: sound.fontSize,
          color: sound.color,
          textShadow: '2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000',
          whiteSpace: 'nowrap',
        }}
      >
        {sound.text}
      </div>
    </div>
  );
}
