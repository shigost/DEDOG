interface ExplosionProps {
  x: number;
  y: number;
  onComplete: () => void;
}

export function Explosion({ x, y, onComplete }: ExplosionProps) {
  // Auto-remove after animation
  React.useEffect(() => {
    const timer = setTimeout(onComplete, 600);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const [scale, setScale] = React.useState(0.3);
  const [opacity, setOpacity] = React.useState(1);

  React.useEffect(() => {
    let frame = 0;
    const animate = () => {
      frame++;
      const progress = frame / 36; // 0.6s at 60fps
      
      if (progress <= 0.5) {
        setScale(0.3 + progress * 2 * 0.9); // 0.3 to 1.2
        setOpacity(1 - progress * 0.2); // 1 to 0.9
      } else {
        setScale(1.2 + (progress - 0.5) * 2 * 0.6); // 1.2 to 1.8
        setOpacity(0.9 - (progress - 0.5) * 2 * 0.9); // 0.9 to 0
      }
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, []);

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        transition: 'transform 0.05s, opacity 0.05s',
      }}
    >
      {/* Explosion effect */}
      <svg width="80" height="80" viewBox="0 0 80 80">
        <defs>
          <radialGradient id="explosionGrad" cx="50%" cy="50%">
            <stop offset="0%" style={{stopColor: '#FFD700', stopOpacity: 1}} />
            <stop offset="40%" style={{stopColor: '#FF8C00', stopOpacity: 0.8}} />
            <stop offset="80%" style={{stopColor: '#FF4500', stopOpacity: 0.4}} />
            <stop offset="100%" style={{stopColor: '#FF0000', stopOpacity: 0}} />
          </radialGradient>
        </defs>
        
        {/* Main explosion burst */}
        <circle cx="40" cy="40" r="35" fill="url(#explosionGrad)" opacity="0.9"/>
        
        {/* Explosion spikes */}
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 40 + Math.cos(rad) * 15;
            const y1 = 40 + Math.sin(rad) * 15;
            const x2 = 40 + Math.cos(rad) * 40;
            const y2 = 40 + Math.sin(rad) * 40;
            
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#FFD700"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.7"
              />
            );
          })}
        </g>
        
        {/* Star burst shapes */}
        <g opacity="0.8">
          <path d="M 40 10 L 43 25 L 50 20 L 45 32 L 55 35 L 43 38 L 45 50 L 40 40 L 35 50 L 37 38 L 25 35 L 35 32 L 30 20 L 37 25 Z" 
                fill="#FFF" 
                stroke="#FFD700" 
                strokeWidth="2"/>
        </g>
        
        {/* Outer glow rings */}
        <circle cx="40" cy="40" r="30" fill="none" stroke="#FF8C00" strokeWidth="3" opacity="0.5"/>
        <circle cx="40" cy="40" r="25" fill="none" stroke="#FFD700" strokeWidth="2" opacity="0.6"/>
        
        {/* Impact particles */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x = 40 + Math.cos(rad) * 28;
          const y = 40 + Math.sin(rad) * 28;
          
          return (
            <circle
              key={`particle-${i}`}
              cx={x}
              cy={y}
              r="3"
              fill="#FFD700"
              opacity="0.8"
            />
          );
        })}
      </svg>
    </div>
  );
}

import React from 'react';
