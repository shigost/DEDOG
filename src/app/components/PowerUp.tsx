interface PowerUpProps {
  x: number;
  y: number;
  type: 'speed' | 'shield' | 'freeze' | 'magnet';
  collected: boolean;
}

export function PowerUp({ x, y, type, collected }: PowerUpProps) {
  if (collected) return null;

  const powerUps = {
    speed: {
      color: '#FFD700',
      icon: '⚡',
      glow: '#FFF700',
    },
    shield: {
      color: '#00BCD4',
      icon: '🛡️',
      glow: '#00E5FF',
    },
    freeze: {
      color: '#87CEEB',
      icon: '❄️',
      glow: '#B2EBF2',
    },
    magnet: {
      color: '#FF1493',
      icon: '🧲',
      glow: '#FF69B4',
    },
  };

  const powerUp = powerUps[type];

  return (
    <div
      className="absolute"
      style={{ 
        left: `${x}px`, 
        top: `${y}px`,
        animation: 'float 2s ease-in-out infinite'
      }}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="w-16 h-16 rounded-full blur-xl opacity-60"
          style={{ 
            backgroundColor: powerUp.glow,
            animation: 'pop 1s ease-in-out infinite'
          }}
        ></div>
      </div>
      
      {/* Power-up */}
      <div className="relative">
        <svg width="50" height="50" viewBox="0 0 50 50">
          {/* Rotating outer ring */}
          <circle 
            cx="25" 
            cy="25" 
            r="22" 
            fill="none" 
            stroke={powerUp.color} 
            strokeWidth="3"
            strokeDasharray="5,5"
            style={{ animation: 'spin 3s linear infinite' }}
          />
          
          {/* Main circle */}
          <circle cx="25" cy="25" r="18" fill={powerUp.color} stroke="#000" strokeWidth="4"/>
          <circle cx="25" cy="25" r="15" fill="#fff" opacity="0.3"/>
          
          {/* Shine */}
          <circle cx="20" cy="18" r="5" fill="#fff" opacity="0.6"/>
        </svg>
        
        {/* Icon */}
        <div className="absolute inset-0 flex items-center justify-center text-3xl">
          {powerUp.icon}
        </div>
      </div>
      
      {/* Label */}
      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
        <div className="bg-black text-white px-2 py-1 rounded text-xs border-2 border-white" style={{ fontFamily: 'Impact, sans-serif' }}>
          {type.toUpperCase()}
        </div>
      </div>
    </div>
  );
}

// Add to globals.css
const spinKeyframes = `
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`;
