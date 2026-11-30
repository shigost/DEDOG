interface VioletProps {
  x: number;
  y: number;
  facing: 'left' | 'right';
  state: 'chasing' | 'distracted' | 'wagging';
  isWagAttacking?: boolean;
}

export function Violet({ x, y, facing, state, isWagAttacking = false }: VioletProps) {
  return (
    <div
      className="absolute transition-all duration-100"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
      }}
    >
      <div className="relative">
        {/* Violet Violator - Professional Kawaii Black Lab */}
        <svg width="100" height="80" viewBox="0 0 100 80" className="relative">
          <defs>
            <radialGradient id="violetBody" cx="50%" cy="50%">
              <stop offset="0%" style={{stopColor: '#2a2a2a', stopOpacity: 1}} />
              <stop offset="100%" style={{stopColor: '#1a1a1a', stopOpacity: 1}} />
            </radialGradient>
          </defs>
          
          {/* Body - smooth and rounded */}
          <ellipse cx="52" cy="50" rx="30" ry="18" fill="url(#violetBody)" stroke="#000" strokeWidth="3.5"/>
          <ellipse cx="50" cy="51" rx="20" ry="12" fill="#2a2a2a" opacity="0.3"/>
          
          {/* Head - perfect round */}
          <circle cx="26" cy="28" r="22" fill="#1a1a1a" stroke="#000" strokeWidth="3.5"/>
          <ellipse cx="26" cy="30" rx="16" ry="14" fill="#2a2a2a" opacity="0.25"/>
          
          {/* Floppy ears with pink inners */}
          <g>
            <ellipse cx="10" cy="31" rx="9" ry="17" fill="#1a1a1a" stroke="#000" strokeWidth="3.5" transform="rotate(-20 10 31)"/>
            <ellipse cx="10" cy="34" rx="5.5" ry="12" fill="#FFB6C1" transform="rotate(-20 10 34)"/>
            
            <ellipse cx="42" cy="31" rx="9" ry="17" fill="#1a1a1a" stroke="#000" strokeWidth="3.5" transform="rotate(20 42 31)"/>
            <ellipse cx="42" cy="34" rx="5.5" ry="12" fill="#FFB6C1" transform="rotate(20 42 34)"/>
          </g>
          
          {/* Snout - detailed */}
          <ellipse cx="14" cy="35" rx="11" ry="10" fill="#2a2a2a" stroke="#000" strokeWidth="3"/>
          <ellipse cx="14" cy="35" rx="7" ry="6" fill="#1a1a1a"/>
          
          {/* Nose - shiny */}
          <ellipse cx="12" cy="35" rx="5.5" ry="5" fill="#000"/>
          <ellipse cx="11.5" cy="34" rx="2" ry="1.5" fill="#4a4a4a"/>
          <circle cx="10.5" cy="33.5" r="1" fill="#6a6a6a"/>
          
          {/* HUGE kawaii eyes */}
          <g>
            <ellipse cx="20" cy="24" rx="7" ry="8" fill="#fff" stroke="#000" strokeWidth="2.5"/>
            <circle cx="21" cy="25" r="5" fill="#8B4513"/>
            <circle cx="22" cy="23.5" r="2.5" fill="#000"/>
            <ellipse cx="23" cy="22.5" rx="1.5" ry="1.2" fill="#fff"/>
            <circle cx="19" cy="24" r="0.7" fill="#fff" opacity="0.5"/>
            {(state === 'wagging' || state === 'chasing') && (
              <text x="21" y="26.5" textAnchor="middle" fontSize="6" fill="#FF1493">❤</text>
            )}
            
            <ellipse cx="34" cy="24" rx="7" ry="8" fill="#fff" stroke="#000" strokeWidth="2.5"/>
            <circle cx="35" cy="25" r="5" fill="#8B4513"/>
            <circle cx="36" cy="23.5" r="2.5" fill="#000"/>
            <ellipse cx="37" cy="22.5" rx="1.5" ry="1.2" fill="#fff"/>
            <circle cx="33" cy="24" r="0.7" fill="#fff" opacity="0.5"/>
            {(state === 'wagging' || state === 'chasing') && (
              <text x="35" y="26.5" textAnchor="middle" fontSize="6" fill="#FF1493">❤</text>
            )}
          </g>
          
          {/* Happy mouth */}
          {state === 'wagging' && (
            <path d="M 9 38 Q 14 41 19 38" stroke="#000" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
          )}
          
          {/* Tongue when happy */}
          {(state === 'wagging' || state === 'chasing') && (
            <>
              <ellipse cx="14" cy="41" rx="6" ry="3.5" fill="#FF69B4" stroke="#000" strokeWidth="2"/>
              <ellipse cx="14" cy="40.5" rx="4" ry="2" fill="#FF1493" opacity="0.4"/>
            </>
          )}
          
          {/* Tail with animation and more detail - adjusted position */}
          <g className={state === 'wagging' || isWagAttacking ? 'animate-wiggle' : ''} style={{ transformOrigin: '78px 48px' }}>
            <path 
              d="M 78 48 Q 86 43 93 38" 
              stroke="#1a1a1a" 
              strokeWidth="10" 
              fill="none" 
              strokeLinecap="round"
            />
            <path 
              d="M 78 48 Q 86 43 93 38" 
              stroke="#000" 
              strokeWidth="13" 
              fill="none" 
              strokeLinecap="round"
              opacity="0.3"
            />
            {/* Tail fur detail */}
            <path 
              d="M 80 47 Q 86 42 91 37" 
              stroke="#2a2a2a" 
              strokeWidth="3" 
              fill="none" 
              strokeLinecap="round"
              opacity="0.6"
            />
          </g>
          
          {/* Legs - adjusted for smaller body */}
          <rect x="32" y="64" width="6" height="12" fill="#1a1a1a" stroke="#000" strokeWidth="3" rx="3"/>
          <rect x="44" y="64" width="6" height="12" fill="#1a1a1a" stroke="#000" strokeWidth="3" rx="3"/>
          <rect x="56" y="64" width="6" height="12" fill="#1a1a1a" stroke="#000" strokeWidth="3" rx="3"/>
          <rect x="68" y="64" width="6" height="12" fill="#1a1a1a" stroke="#000" strokeWidth="3" rx="3"/>
          
          {/* Paws */}
          <ellipse cx="35" cy="74" rx="4" ry="3" fill="#2a2a2a" stroke="#000" strokeWidth="2"/>
          <ellipse cx="47" cy="74" rx="4" ry="3" fill="#2a2a2a" stroke="#000" strokeWidth="2"/>
          <ellipse cx="59" cy="74" rx="4" ry="3" fill="#2a2a2a" stroke="#000" strokeWidth="2"/>
          <ellipse cx="71" cy="74" rx="4" ry="3" fill="#2a2a2a" stroke="#000" strokeWidth="2"/>
        </svg>
        
        {/* State indicators with AT styling */}
        {state === 'distracted' && (
          <div className="absolute -top-20 left-1/2 transform -translate-x-1/2" style={{ animation: 'float 2s ease-in-out infinite' }}>
            <svg width="40" height="40" viewBox="0 0 40 40">
              {/* Bone */}
              <g>
                <circle cx="10" cy="20" r="6" fill="#F5E6D3" stroke="#000" strokeWidth="3"/>
                <rect x="10" y="17" width="20" height="6" fill="#F5E6D3" stroke="#000" strokeWidth="3"/>
                <circle cx="30" cy="20" r="6" fill="#F5E6D3" stroke="#000" strokeWidth="3"/>
              </g>
            </svg>
          </div>
        )}
        
        {isWagAttacking && (
          <div 
            className="absolute -top-24 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-4 py-2 rounded-full border-4 border-black"
            style={{ animation: 'pop 0.5s ease-out infinite' }}
          >
            <span className="font-black text-xl">WAG ATTACK!</span>
          </div>
        )}
        
        {state === 'chasing' && !isWagAttacking && (
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2" style={{ animation: 'float 1.5s ease-in-out infinite' }}>
            <svg width="30" height="30" viewBox="0 0 30 30">
              <path d="M 15 5 L 18 12 L 25 12 L 19 17 L 22 25 L 15 20 L 8 25 L 11 17 L 5 12 L 12 12 Z" fill="#FF69B4" stroke="#000" strokeWidth="2"/>
            </svg>
          </div>
        )}
        
        {/* Sparkles for wag attack */}
        {isWagAttacking && (
          <>
            <div className="absolute -top-10 -left-8" style={{ animation: 'sparkle 0.8s ease-in-out infinite' }}>
              <svg width="20" height="20" viewBox="0 0 20 20">
                <path d="M 10 2 L 11 9 L 18 10 L 11 11 L 10 18 L 9 11 L 2 10 L 9 9 Z" fill="#FFD700" stroke="#000" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="absolute -top-6 left-20" style={{ animation: 'sparkle 0.6s ease-in-out infinite 0.2s' }}>
              <svg width="16" height="16" viewBox="0 0 16 16">
                <path d="M 8 1 L 9 7 L 15 8 L 9 9 L 8 15 L 7 9 L 1 8 L 7 7 Z" fill="#FFD700" stroke="#000" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="absolute top-4 -left-4" style={{ animation: 'sparkle 0.7s ease-in-out infinite 0.4s' }}>
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path d="M 9 1 L 10 8 L 17 9 L 10 10 L 9 17 L 8 10 L 1 9 L 8 8 Z" fill="#FFD700" stroke="#000" strokeWidth="1.5"/>
              </svg>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
