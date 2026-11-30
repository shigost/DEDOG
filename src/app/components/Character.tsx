interface CharacterProps {
  type: 'avocado' | 'banana';
  x: number;
  y: number;
  facing: 'left' | 'right';
  isActive: boolean;
  expression?: 'happy' | 'worried' | 'focused' | 'scared' | 'confident';
  isMoving?: boolean;
  isJumping?: boolean;
}

export function Character({ type, x, y, facing, isActive, expression = 'happy', isMoving = false, isJumping = false }: CharacterProps) {
  const bobOffset = isMoving && !isJumping ? Math.sin(Date.now() / 100) * 3 : 0;

  if (type === 'avocado') {
    return (
      <div
        className="absolute transition-all duration-100"
        style={{
          left: `${x}px`,
          top: `${y + bobOffset}px`,
          transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
        }}
      >
        <div className="relative" style={{ animation: isJumping ? '' : 'float 3s ease-in-out infinite' }}>
          {/* Abogado - Avocado Lawyer with head IN THE MIDDLE of his body, little legs */}
          <div className="relative w-20 h-32">
            <svg width="80" height="128" viewBox="0 0 80 128" className="absolute inset-0">
              <defs>
                <radialGradient id="avocadoBodyGrad" cx="40%" cy="40%">
                  <stop offset="0%" style={{stopColor: '#6FA84F', stopOpacity: 1}} />
                  <stop offset="60%" style={{stopColor: '#5A8C3A', stopOpacity: 1}} />
                  <stop offset="100%" style={{stopColor: '#4A7A2A', stopOpacity: 1}} />
                </radialGradient>
              </defs>
              
              {/* LARGE Oval-shaped avocado body - THE MAIN SILHOUETTE */}
              <ellipse cx="40" cy="60" rx="35" ry="50" fill="url(#avocadoBodyGrad)" stroke="#000" strokeWidth="3.5"/>
              <ellipse cx="40" cy="60" rx="30" ry="45" fill="#7FB069"/>
              <ellipse cx="40" cy="60" rx="28" ry="42" fill="#8BC77A" opacity="0.5"/>
              
              {/* Little stubby legs at bottom */}
              <ellipse 
                cx="28" 
                cy={108 + (isMoving ? Math.sin(Date.now() / 100) * 2 : 0)} 
                rx="7" 
                ry="10" 
                fill="#5A8C3A" 
                stroke="#000" 
                strokeWidth="3"
              />
              <ellipse 
                cx="52" 
                cy={108 + (isMoving ? Math.sin(Date.now() / 100 + Math.PI) * 2 : 0)} 
                rx="7" 
                ry="10" 
                fill="#5A8C3A" 
                stroke="#000" 
                strokeWidth="3"
              />
              
              {/* Arms - nubby with highlights */}
              <ellipse cx="8" cy="55" rx="9" ry="6" fill="#5A8C3A" stroke="#000" strokeWidth="3"/>
              <ellipse cx="9" cy="54" rx="5" ry="3" fill="#6FA84F" opacity="0.5"/>
              <ellipse cx="72" cy="55" rx="9" ry="6" fill="#5A8C3A" stroke="#000" strokeWidth="3"/>
              <ellipse cx="71" cy="54" rx="5" ry="3" fill="#6FA84F" opacity="0.5"/>
              
              {/* The pit - ABOGADO'S HEAD IN THE MIDDLE OF THE BODY */}
              <ellipse cx="40" cy="55" rx="24" ry="26" fill="#C17F4F" stroke="#000" strokeWidth="3.5"/>
              <ellipse cx="40" cy="55" rx="21" ry="23" fill="#D4936A"/>
              
              {/* Face background for visibility */}
              <ellipse cx="40" cy="57" rx="18" ry="20" fill="#FFF" opacity="0.92"/>
              
              {/* Dynamic face on the pit/head IN THE MIDDLE */}
              <g>
                {/* Eyes based on expression */}
                {expression === 'scared' && (
                  <>
                    <circle cx="33" cy="53" r="4.5" fill="#fff" stroke="#000" strokeWidth="2"/>
                    <circle cx="33" cy="52" r="2.5" fill="#000"/>
                    <circle cx="47" cy="53" r="4.5" fill="#fff" stroke="#000" strokeWidth="2"/>
                    <circle cx="47" cy="52" r="2.5" fill="#000"/>
                  </>
                )}
                {expression === 'worried' && (
                  <>
                    <ellipse cx="33" cy="53" rx="3.5" ry="5" fill="#000"/>
                    <ellipse cx="47" cy="53" rx="3.5" ry="5" fill="#000"/>
                    {/* Sweat drop */}
                    <path d="M 49 50 Q 51 47 51 44 Q 51 41 49 41" stroke="#87CEEB" strokeWidth="2" fill="none"/>
                  </>
                )}
                {expression === 'focused' && (
                  <>
                    <line x1="29" y1="53" x2="37" y2="53" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
                    <line x1="43" y1="53" x2="51" y2="53" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
                  </>
                )}
                {expression === 'confident' && (
                  <>
                    <ellipse cx="33" cy="53" rx="3.5" ry="4.5" fill="#000"/>
                    <ellipse cx="47" cy="53" rx="3.5" ry="4.5" fill="#000"/>
                    {/* Cool eyebrow */}
                    <path d="M 28 48 Q 33 46 38 48" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  </>
                )}
                {(expression === 'happy' || !expression) && (
                  <>
                    <ellipse cx="33" cy="53" rx="3.5" ry="4.5" fill="#000"/>
                    <ellipse cx="47" cy="53" rx="3.5" ry="4.5" fill="#000"/>
                  </>
                )}
                
                {/* Mouth based on expression */}
                {expression === 'scared' && (
                  <ellipse cx="40" cy="65" rx="5" ry="7" fill="#000"/>
                )}
                {expression === 'worried' && (
                  <path d="M 32 65 Q 40 61 48 65" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>
                )}
                {expression === 'focused' && (
                  <line x1="34" y1="63" x2="46" y2="63" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                )}
                {(expression === 'happy' || expression === 'confident') && (
                  <path d="M 32 63 Q 40 69 48 63" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>
                )}
              </g>
            </svg>
            
            {/* Male lawyer haircut - fitted on the pit head, with side part and forehead curl */}
            <svg width="56" height="30" viewBox="0 0 56 30" className="absolute left-1/2 -translate-x-1/2" style={{ top: '20px', zIndex: 5 }}>
              {/* Main hair volume - wraps around the head/pit */}
              <path 
                d="M 8 22 Q 6 18 6 14 Q 6 9 9 6 Q 13 3 18 1 Q 23 0 28 0 Q 33 0 38 1 Q 43 3 47 6 Q 50 9 50 14 Q 50 18 48 22" 
                fill="#1A1A1A" 
                stroke="#000" 
                strokeWidth="3"
              />
              
              {/* Hair texture on right side - gelled look */}
              <path 
                d="M 31 2 Q 36 4 40 7" 
                fill="none" 
                stroke="#000" 
                strokeWidth="1.3" 
                opacity="0.4"
              />
              <path 
                d="M 33 5 Q 37 7 41 10" 
                fill="none" 
                stroke="#000" 
                strokeWidth="1.3" 
                opacity="0.4"
              />
              <path 
                d="M 35 8 Q 39 10 43 12" 
                fill="none" 
                stroke="#000" 
                strokeWidth="1.3" 
                opacity="0.4"
              />
              
              {/* Side part - distinct left side part */}
              <path 
                d="M 17 4 Q 22 6 28 9" 
                fill="none" 
                stroke="#000" 
                strokeWidth="2.3" 
                strokeLinecap="round"
              />
              
              {/* Forehead curl - curls DOWN but stays compact */}
              <path 
                d="M 19 20 Q 17 17 15 16 Q 13 14 11 15 Q 9 16 8 18 Q 8 21 10 23 Q 11 24 13 24 Q 15 23 16 21" 
                fill="#1A1A1A" 
                stroke="#000" 
                strokeWidth="2.8"
              />
              
              {/* Inner curl detail - showing the downward swoosh */}
              <path 
                d="M 12 17 Q 10 19 10 22" 
                fill="none" 
                stroke="#000" 
                strokeWidth="1.3" 
                opacity="0.6"
              />
              
              {/* Hair highlights for depth */}
              <ellipse cx="34" cy="5" rx="4.5" ry="2.2" fill="#3D3D3D" opacity="0.5"/>
              <ellipse cx="22" cy="10" rx="2.8" ry="1.8" fill="#3D3D3D" opacity="0.6"/>
            </svg>
            
            {/* Professional Lawyer Glasses */}
            <svg width="42" height="18" viewBox="0 0 42 18" className="absolute left-1/2 -translate-x-1/2" style={{ top: '46px', zIndex: 10 }}>
              {/* Left lens - professional round */}
              <circle cx="10" cy="9" r="7.5" fill="rgba(255,255,255,0.12)" stroke="#000" strokeWidth="2.8"/>
              <circle cx="10" cy="9" r="6.5" fill="rgba(200,220,255,0.08)"/>
              <ellipse cx="11.5" cy="6.5" rx="2.2" ry="1.6" fill="#fff" opacity="0.5"/>
              
              {/* Bridge */}
              <line x1="17.5" y1="9" x2="24.5" y2="9" stroke="#000" strokeWidth="2.8"/>
              
              {/* Right lens - professional round */}
              <circle cx="32" cy="9" r="7.5" fill="rgba(255,255,255,0.12)" stroke="#000" strokeWidth="2.8"/>
              <circle cx="32" cy="9" r="6.5" fill="rgba(200,220,255,0.08)"/>
              <ellipse cx="33.5" cy="6.5" rx="2.2" ry="1.6" fill="#fff" opacity="0.5"/>
              
              {/* Temple arms */}
              <line x1="2.5" y1="9" x2="0" y2="9" stroke="#000" strokeWidth="2.3" opacity="0.7"/>
              <line x1="39.5" y1="9" x2="42" y2="9" stroke="#000" strokeWidth="2.3"/>
              
              {/* Light glare on lenses */}
              <circle cx="7.5" cy="6.5" r="2.2" fill="#fff" opacity="0.8"/>
              <circle cx="29.5" cy="6.5" r="2.2" fill="#fff" opacity="0.8"/>
            </svg>
            
            {/* Professional tie */}
            <svg width="20" height="36" viewBox="0 0 20 36" className="absolute left-1/2 -translate-x-1/2" style={{ top: '73px', zIndex: 10 }}>
              <polygon points="10,0 5,8 15,8" fill="#C41E3A" stroke="#000" strokeWidth="2.3"/>
              <polygon points="6,8 14,8 12,30 8,30" fill="#C41E3A" stroke="#000" strokeWidth="2.3"/>
              {/* Tie pattern */}
              <line x1="10" y1="11" x2="10" y2="26" stroke="#8B0000" strokeWidth="1.8" opacity="0.5"/>
            </svg>
            
            {/* Professional briefcase */}
            <svg width="30" height="24" viewBox="0 0 30 24" className="absolute -right-7 top-14">
              <rect x="2" y="6" width="26" height="15" rx="2" fill="#8B4513" stroke="#000" strokeWidth="3.2"/>
              <rect x="4" y="8" width="22" height="11" fill="#A0522D"/>
              {/* Handle */}
              <path d="M 10 6 Q 10 2 15 2 Q 20 2 20 6" stroke="#000" strokeWidth="2.8" fill="none"/>
              {/* Lock */}
              <rect x="13" y="12" width="4" height="3.5" fill="#FFD700" stroke="#000" strokeWidth="1.4"/>
              {/* Details */}
              <line x1="6" y1="13.5" x2="24" y2="13.5" stroke="#6D4C41" strokeWidth="1.8"/>
              <circle cx="7" cy="11" r="1.3" fill="#6D4C41"/>
              <circle cx="23" cy="11" r="1.3" fill="#6D4C41"/>
            </svg>
          </div>
          
          {isActive && (
            <div 
              className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black px-4 py-1.5 rounded-full border-4 border-black whitespace-nowrap"
              style={{ animation: 'bounce-in 0.5s ease-out' }}
            >
              <span className="font-black text-lg">ABOGADO</span>
            </div>
          )}
          
          {/* Speed lines when moving fast */}
          {isMoving && !isJumping && (
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full">
              <svg width="20" height="60" viewBox="0 0 20 60">
                <line x1="0" y1="15" x2="15" y2="15" stroke="#000" strokeWidth="2" opacity="0.3"/>
                <line x1="5" y1="25" x2="18" y2="25" stroke="#000" strokeWidth="2" opacity="0.4"/>
                <line x1="0" y1="35" x2="15" y2="35" stroke="#000" strokeWidth="2" opacity="0.3"/>
                <line x1="3" y1="45" x2="16" y2="45" stroke="#000" strokeWidth="2" opacity="0.4"/>
              </svg>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Banana character - Alyssa with feminine body, banana peel as hair, stem on top
  return (
    <div
      className="absolute transition-all duration-100"
      style={{
        left: `${x}px`,
        top: `${y + bobOffset}px`,
        transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
      }}
    >
      <div className="relative" style={{ animation: isJumping ? '' : 'float 2.5s ease-in-out infinite' }}>
        <div className="relative w-18 h-32">
          {/* Alyssa Banana - large head, feminine body, peel as hair, stem on top */}
          <svg width="72" height="128" viewBox="0 0 72 128" className="absolute inset-0">
            <defs>
              <linearGradient id="bananaBodyGrad" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" style={{stopColor: '#FFF59D', stopOpacity: 1}} />
                <stop offset="40%" style={{stopColor: '#FFF176', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#FFE135', stopOpacity: 1}} />
              </linearGradient>
              <linearGradient id="bananaPeelHairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#FFF59D', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#FFD54F', stopOpacity: 1}} />
              </linearGradient>
            </defs>
            
            {/* Feminine body shape - slightly curved, narrower waist */}
            <path 
              d="M 36 56 Q 24 60 22 76 Q 20 92 24 104 Q 28 114 36 118 Q 44 114 48 104 Q 52 92 50 76 Q 48 60 36 56 Z" 
              fill="url(#bananaBodyGrad)" 
              stroke="#000" 
              strokeWidth="3.5"
            />
            
            {/* Body highlights */}
            <ellipse cx="30" cy="70" rx="6" ry="10" fill="#FFF" opacity="0.28"/>
            <ellipse cx="32" cy="66" rx="4" ry="6" fill="#FFF" opacity="0.2"/>
            
            {/* Banana spots for texture */}
            <ellipse cx="28" cy="86" rx="3.5" ry="4" fill="#D4AF37" opacity="0.35"/>
            <ellipse cx="42" cy="98" rx="3.5" ry="4.5" fill="#D4AF37" opacity="0.38"/>
            <ellipse cx="36" cy="104" rx="3" ry="3.5" fill="#D4AF37" opacity="0.32"/>
            
            {/* Little legs */}
            <ellipse 
              cx="28" 
              cy={118 + (isMoving ? Math.sin(Date.now() / 100) * 2 : 0)} 
              rx="6" 
              ry="10" 
              fill="#FFE135" 
              stroke="#000" 
              strokeWidth="3"
            />
            <ellipse 
              cx="44" 
              cy={118 + (isMoving ? Math.sin(Date.now() / 100 + Math.PI) * 2 : 0)} 
              rx="6" 
              ry="10" 
              fill="#FFE135" 
              stroke="#000" 
              strokeWidth="3"
            />
            
            {/* Arms */}
            <ellipse cx="8" cy="68" rx="7" ry="5" fill="#FFE135" stroke="#000" strokeWidth="3"/>
            <ellipse cx="64" cy="68" rx="7" ry="5" fill="#FFE135" stroke="#000" strokeWidth="3"/>
            
            {/* LARGE HEAD - banana peel as the head */}
            <ellipse cx="36" cy="30" rx="26" ry="28" fill="url(#bananaPeelHairGrad)" stroke="#000" strokeWidth="3.5"/>
            
            {/* Banana peel segments that double as "hair" - flowing around the head */}
            <path 
              d="M 14 22 Q 10 26 10 32 Q 10 38 14 42" 
              fill="none" 
              stroke="#000" 
              strokeWidth="3" 
              strokeLinecap="round"
            />
            <path 
              d="M 58 22 Q 62 26 62 32 Q 62 38 58 42" 
              fill="none" 
              stroke="#000" 
              strokeWidth="3" 
              strokeLinecap="round"
            />
            
            {/* Peel texture lines - like hair strands */}
            <path 
              d="M 20 18 Q 24 22 28 26" 
              fill="none" 
              stroke="#F4D03F" 
              strokeWidth="2" 
              opacity="0.6"
            />
            <path 
              d="M 44 26 Q 48 22 52 18" 
              fill="none" 
              stroke="#F4D03F" 
              strokeWidth="2" 
              opacity="0.6"
            />
            
            {/* Inner peel highlights - hair shine */}
            <ellipse cx="25" cy="20" rx="4" ry="6" fill="#FFF" opacity="0.35"/>
            <ellipse cx="47" cy="20" rx="4" ry="6" fill="#FFF" opacity="0.35"/>
            
            {/* Stem popping out of head - like a hair accessory */}
            <rect x="33" y="2" width="6" height="12" fill="#7CB342" stroke="#000" strokeWidth="2.5" rx="1"/>
            <ellipse cx="36" cy="2" rx="3" ry="2" fill="#689F38" stroke="#000" strokeWidth="2"/>
            
            {/* Face background - clean */}
            <ellipse cx="36" cy="32" rx="18" ry="16" fill="#FFF" opacity="0.94"/>
            
            {/* Dynamic face based on expression */}
            <g>
              {/* Eyes - HUGE sparkling kawaii */}
              {(expression === 'happy' || !expression) && (
                <>
                  <ellipse cx="28" cy="28" rx="5" ry="6.5" fill="#000"/>
                  <circle cx="29" cy="27" r="3" fill="#fff"/>
                  <circle cx="28.5" cy="25.5" r="1.3" fill="#fff"/>
                  <circle cx="29.5" cy="29" r="0.8" fill="#fff" opacity="0.6"/>
                  
                  <ellipse cx="44" cy="28" rx="5" ry="6.5" fill="#000"/>
                  <circle cx="45" cy="27" r="3" fill="#fff"/>
                  <circle cx="44.5" cy="25.5" r="1.3" fill="#fff"/>
                  <circle cx="45.5" cy="29" r="0.8" fill="#fff" opacity="0.6"/>
                  
                  {/* Long feminine eyelashes */}
                  <path d="M 24 24 L 22 21" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 25 22 L 24 18" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 32 24 L 34 21" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 40 24 L 38 21" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 47 22 L 48 18" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 48 24 L 50 21" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                </>
              )}
              {expression === 'confident' && (
                <>
                  <path d="M 23 26 L 33 28" stroke="#000" strokeWidth="3.5" strokeLinecap="round"/>
                  <path d="M 39 28 L 49 26" stroke="#000" strokeWidth="3.5" strokeLinecap="round"/>
                  {/* Eyelashes */}
                  <path d="M 24 24 L 22 21" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 48 24 L 50 21" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                </>
              )}
              {expression === 'focused' && (
                <>
                  <circle cx="28" cy="28" r="4" fill="#000"/>
                  <circle cx="44" cy="28" r="4" fill="#000"/>
                  {/* Determined eyebrows */}
                  <line x1="23" y1="23" x2="31" y2="25" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
                  <line x1="41" y1="25" x2="49" y2="23" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
                </>
              )}
              {expression === 'worried' && (
                <>
                  <ellipse cx="28" cy="28" rx="4" ry="6" fill="#000"/>
                  <ellipse cx="44" cy="28" rx="4" ry="6" fill="#000"/>
                  {/* Worried eyebrows */}
                  <path d="M 23 23 Q 28 20 33 23" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  <path d="M 39 23 Q 44 20 49 23" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                </>
              )}
              
              {/* Mouth */}
              {(expression === 'happy' || expression === 'confident' || !expression) && (
                <path d="M 25 40 Q 36 46 47 40" stroke="#000" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
              )}
              {expression === 'focused' && (
                <path d="M 28 40 Q 36 44 44 40" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>
              )}
              {expression === 'worried' && (
                <path d="M 28 42 Q 36 38 44 42" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>
              )}
              
              {/* Rosy blush marks - kawaii style */}
              <ellipse cx="16" cy="35" rx="5" ry="3.5" fill="#FFB6C1" opacity="0.75"/>
              <ellipse cx="56" cy="35" rx="5" ry="3.5" fill="#FFB6C1" opacity="0.75"/>
            </g>
          </svg>
          
          {/* Pink bow accessory on the peel/hair */}
          <svg width="42" height="24" viewBox="0 0 42 24" className="absolute -top-2 left-1/2 -translate-x-1/2" style={{ zIndex: 15 }}>
            {/* Left bow loop */}
            <circle cx="10" cy="12" r="8" fill="#FF1493" stroke="#000" strokeWidth="3"/>
            <ellipse cx="9" cy="10" rx="3.5" ry="5" fill="#FF69B4" opacity="0.6"/>
            {/* Right bow loop */}
            <circle cx="32" cy="12" r="8" fill="#FF1493" stroke="#000" strokeWidth="3"/>
            <ellipse cx="31" cy="10" rx="3.5" ry="5" fill="#FF69B4" opacity="0.6"/>
            {/* Center knot */}
            <circle cx="21" cy="12" r="5" fill="#C71585" stroke="#000" strokeWidth="3"/>
            {/* Bow ribbons hanging down */}
            <path d="M 21 17 L 19 24" stroke="#FF1493" strokeWidth="3" strokeLinecap="round"/>
            <path d="M 21 17 L 23 24" stroke="#FF1493" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          
          {/* Heart necklace */}
          <svg width="18" height="18" viewBox="0 0 18 18" className="absolute left-1/2 -translate-x-1/2 top-14">
            <path d="M 9 16 L 3 10 Q 2 9 2 7 Q 2 5 4 5 Q 6 5 9 7 Q 12 5 14 5 Q 16 5 16 7 Q 16 9 15 10 Z" fill="#FF69B4" stroke="#000" strokeWidth="2.5"/>
            <circle cx="6" cy="7" r="1.5" fill="#FF1493"/>
          </svg>
        </div>
        
        {isActive && (
          <div 
            className="absolute -top-14 left-1/2 transform -translate-x-1/2 bg-pink-400 text-white px-4 py-1.5 rounded-full border-4 border-black whitespace-nowrap"
            style={{ animation: 'bounce-in 0.5s ease-out' }}
          >
            <span className="font-black text-lg">ALYSSA</span>
          </div>
        )}
        
        {/* Speed lines when moving fast */}
        {isMoving && !isJumping && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full">
            <svg width="20" height="60" viewBox="0 0 20 60">
              <line x1="0" y1="15" x2="15" y2="15" stroke="#000" strokeWidth="2" opacity="0.3"/>
              <line x1="5" y1="25" x2="18" y2="25" stroke="#000" strokeWidth="2" opacity="0.4"/>
              <line x1="0" y1="35" x2="15" y2="35" stroke="#000" strokeWidth="2" opacity="0.3"/>
              <line x1="3" y1="45" x2="16" y2="45" stroke="#000" strokeWidth="2" opacity="0.4"/>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
