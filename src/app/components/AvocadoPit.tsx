interface AvocadoPitProps {
  x: number;
  y: number;
  direction: 'left' | 'right';
}

export function AvocadoPit({ x, y, direction }: AvocadoPitProps) {
  return (
    <div
      className="absolute transition-all duration-100"
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
    >
      {/* Spinning avocado pit projectile */}
      <div 
        className="relative animate-spin"
        style={{
          transform: direction === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
        }}
      >
        <svg width="24" height="28" viewBox="0 0 24 28">
          <defs>
            <radialGradient id="pitGrad" cx="50%" cy="50%">
              <stop offset="0%" style={{stopColor: '#D4936A', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#C17F4F', stopOpacity: 1}} />
            </radialGradient>
          </defs>
          
          {/* Pit with gradient */}
          <ellipse cx="12" cy="14" rx="10" ry="12" fill="url(#pitGrad)" stroke="#000" strokeWidth="2.5"/>
          <ellipse cx="12" cy="14" rx="8" ry="10" fill="#D4936A"/>
          
          {/* Pit texture lines */}
          <path d="M 12 6 Q 14 10 12 14 Q 10 18 12 22" stroke="#8B5A3C" strokeWidth="1.5" fill="none" opacity="0.6"/>
          <path d="M 8 10 Q 10 14 8 18" stroke="#8B5A3C" strokeWidth="1" fill="none" opacity="0.5"/>
          <path d="M 16 10 Q 14 14 16 18" stroke="#8B5A3C" strokeWidth="1" fill="none" opacity="0.5"/>
          
          {/* Shine highlight */}
          <ellipse cx="14" cy="11" rx="3" ry="4" fill="#fff" opacity="0.3"/>
          
          {/* Motion trails */}
          <g opacity="0.4">
            <ellipse cx={direction === 'right' ? "4" : "20"} cy="14" rx="2" ry="3" fill="#D4936A"/>
            <ellipse cx={direction === 'right' ? "0" : "24"} cy="14" rx="1" ry="2" fill="#C17F4F"/>
          </g>
        </svg>
      </div>
    </div>
  );
}
