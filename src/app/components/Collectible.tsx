interface CollectibleProps {
  x: number;
  y: number;
  type: 'gem' | 'star';
  collected: boolean;
}

export function Collectible({ x, y, type, collected }: CollectibleProps) {
  if (collected) return null;

  if (type === 'gem') {
    return (
      <div
        className="absolute"
        style={{ 
          left: `${x}px`, 
          top: `${y}px`,
          animation: 'float 2s ease-in-out infinite'
        }}
      >
        <svg width="40" height="40" viewBox="0 0 40 40">
          {/* Gem shape */}
          <g style={{ transform: 'rotate(45deg)', transformOrigin: '20px 20px' }}>
            <rect x="8" y="8" width="24" height="24" fill="#00BCD4" stroke="#000" strokeWidth="3"/>
            <polygon points="20,8 32,20 20,32 8,20" fill="#00E5FF"/>
            <polygon points="20,8 26,14 20,20 14,14" fill="#B2EBF2"/>
          </g>
          {/* Sparkle */}
          <circle cx="14" cy="14" r="2" fill="#fff" opacity="0.8"/>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="absolute"
      style={{ 
        left: `${x}px`, 
        top: `${y}px`,
        animation: 'float 2.5s ease-in-out infinite'
      }}
    >
      <svg width="40" height="40" viewBox="0 0 40 40">
        {/* Star */}
        <path 
          d="M 20 4 L 23 15 L 35 15 L 25 22 L 28 34 L 20 27 L 12 34 L 15 22 L 5 15 L 17 15 Z" 
          fill="#FFD700" 
          stroke="#000" 
          strokeWidth="3"
        />
        <path 
          d="M 20 8 L 22 14 L 28 14 L 23 18 L 25 24 L 20 20 L 15 24 L 17 18 L 12 14 L 18 14 Z" 
          fill="#FFEB3B"
        />
        {/* Shine */}
        <circle cx="16" cy="12" r="2" fill="#fff" opacity="0.9"/>
      </svg>
    </div>
  );
}
