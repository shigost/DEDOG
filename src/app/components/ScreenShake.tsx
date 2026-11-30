import { useEffect, useState } from 'react';

interface ScreenShakeProps {
  intensity: number;
  duration: number;
  isShaking: boolean;
  children: React.ReactNode;
}

export function ScreenShake({ intensity, duration, isShaking, children }: ScreenShakeProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!isShaking) {
      setOffset({ x: 0, y: 0 });
      return;
    }

    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      if (elapsed > duration) {
        setOffset({ x: 0, y: 0 });
        return;
      }

      const progress = elapsed / duration;
      const currentIntensity = intensity * (1 - progress);

      setOffset({
        x: (Math.random() - 0.5) * currentIntensity * 2,
        y: (Math.random() - 0.5) * currentIntensity * 2,
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isShaking, intensity, duration]);

  return (
    <div
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: 'transform 0.03s',
      }}
    >
      {children}
    </div>
  );
}
