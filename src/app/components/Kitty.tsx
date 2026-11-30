interface KittyProps {
  x: number;
  y: number;
  facing: 'left' | 'right';
  expression?: 'mischievous' | 'happy' | 'plotting' | 'sleepy' | 'surprised';
  isMoving?: boolean;
  isJumping?: boolean;
}

export function Kitty({ x, y, facing, expression = 'mischievous', isMoving = false, isJumping = false }: KittyProps) {
  const bobOffset = isMoving && !isJumping ? Math.sin(Date.now() / 100) * 3 : 0;

  return (
    <div
      className="absolute transition-all duration-100"
      style={{
        left: `${x}px`,
        top: `${y + bobOffset}px`,
        transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
      }}
    >
      <div className="relative" style={{ animation: isJumping ? '' : 'float 2.8s ease-in-out infinite' }}>
        {/* Kawaii sparkles around Kitty */}
        <svg width="120" height="150" viewBox="0 0 120 150" className="absolute -left-5 -top-5 pointer-events-none" style={{ animation: 'sparkle-rotate 8s linear infinite' }}>
          <g opacity="0.6">
            {/* Sparkle 1 */}
            <path d="M 10 30 L 12 32 L 10 34 L 8 32 Z" fill="#FFD700" stroke="#FFF" strokeWidth="0.5"/>
            <path d="M 10 28 L 10 36" stroke="#FFD700" strokeWidth="1" strokeLinecap="round"/>
            <path d="M 6 32 L 14 32" stroke="#FFD700" strokeWidth="1" strokeLinecap="round"/>
            
            {/* Sparkle 2 */}
            <path d="M 100 40 L 102 42 L 100 44 L 98 42 Z" fill="#FF69B4" stroke="#FFF" strokeWidth="0.5"/>
            <path d="M 100 38 L 100 46" stroke="#FF69B4" strokeWidth="1" strokeLinecap="round"/>
            <path d="M 96 42 L 104 42" stroke="#FF69B4" strokeWidth="1" strokeLinecap="round"/>
            
            {/* Sparkle 3 - smaller */}
            <circle cx="15" cy="80" r="1.5" fill="#87CEEB" stroke="#FFF" strokeWidth="0.5"/>
            <path d="M 15 77 L 15 83" stroke="#87CEEB" strokeWidth="0.8"/>
            <path d="M 12 80 L 18 80" stroke="#87CEEB" strokeWidth="0.8"/>
            
            {/* Sparkle 4 - smaller */}
            <circle cx="105" cy="90" r="1.5" fill="#FFD700" stroke="#FFF" strokeWidth="0.5"/>
            <path d="M 105 87 L 105 93" stroke="#FFD700" strokeWidth="0.8"/>
            <path d="M 102 90 L 108 90" stroke="#FFD700" strokeWidth="0.8"/>
          </g>
        </svg>
        
        <div className="relative w-20 h-28">
          {/* Kitty Kookamonga - Professional Sanrio-Style Cat */}
          <svg width="80" height="112" viewBox="0 0 80 112" className="absolute inset-0">
            <defs>
              <radialGradient id="kittyBodyGradient" cx="40%" cy="40%">
                <stop offset="0%" style={{stopColor: '#2a2a2a', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#1a1a1a', stopOpacity: 1}} />
              </radialGradient>
            </defs>
            
            {/* Chubby body with gradient */}
            <ellipse cx="40" cy="70" rx="25" ry="28" fill="url(#kittyBodyGradient)" stroke="#000" strokeWidth="3.8"/>
            <ellipse cx="40" cy="73" rx="18" ry="20" fill="#2a2a2a" opacity="0.4"/>
            
            {/* Adorable pink collar with golden bell */}
            <ellipse cx="40" cy="52" rx="15" ry="4" fill="#FF69B4" stroke="#000" strokeWidth="3.2"/>
            {/* Bell */}
            <circle cx="40" cy="55.5" r="4" fill="#FFD700" stroke="#000" strokeWidth="2.8"/>
            <circle cx="40" cy="55" r="2.5" fill="#FFF" opacity="0.7"/>
            <circle cx="40" cy="53.5" r="1" fill="#FFF"/>
            <path d="M 38.5 57 L 40 58 L 41.5 57" stroke="#000" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
            
            {/* Perfect round head */}
            <circle cx="40" cy="28" r="28" fill="#1a1a1a" stroke="#000" strokeWidth="3.8"/>
            
            {/* Shiny highlights on head */}
            <ellipse cx="51" cy="16" rx="9" ry="7" fill="#3a3a3a" opacity="0.6"/>
            <ellipse cx="53" cy="13" rx="4" ry="3" fill="#4a4a4a" opacity="0.5"/>
            
            {/* Pointed cat ears - sharp and clean */}
            <g>
              {/* Left ear */}
              <path d="M 16 28 L 10 4 L 28 23 Z" fill="#1a1a1a" stroke="#000" strokeWidth="3.8"/>
              <path d="M 18 26 L 13 10 L 26 21 Z" fill="#FFB6C1"/>
              
              {/* Right ear */}
              <path d="M 64 28 L 70 4 L 52 23 Z" fill="#1a1a1a" stroke="#000" strokeWidth="3.8"/>
              <path d="M 62 26 L 67 10 L 54 21 Z" fill="#FFB6C1"/>
            </g>
            
            {/* Elegant whiskers */}
            <g>
              <line x1="10" y1="31" x2="0" y2="29" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
              <line x1="10" y1="35" x2="0" y2="35" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
              <line x1="10" y1="39" x2="0" y2="41" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
              <line x1="70" y1="31" x2="80" y2="29" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
              <line x1="70" y1="35" x2="80" y2="35" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
              <line x1="70" y1="39" x2="80" y2="41" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
            </g>
            
            {/* ENORMOUS kawaii cat eyes - REPOSITIONED LOWER */}
            <g>
              {expression === 'mischievous' && (
                <>
                  {/* Left eye - huge and golden */}
                  <ellipse cx="27" cy="31" rx="11" ry="13" fill="#FFD700" stroke="#000" strokeWidth="3.2"/>
                  <ellipse cx="27" cy="32" rx="9" ry="11" fill="#FFEB3B"/>
                  <ellipse cx="27" cy="33" rx="7" ry="9" fill="#FFF9C4" opacity="0.6"/>
                  {/* Vertical slit pupil */}
                  <rect x="25" y="29" width="4" height="11" rx="2" fill="#000"/>
                  <ellipse cx="26" cy="29" rx="2.2" ry="3" fill="#fff"/>
                  <circle cx="26" cy="27" r="1.2" fill="#fff"/>
                  
                  {/* Right eye - huge and golden */}
                  <ellipse cx="53" cy="31" rx="11" ry="13" fill="#FFD700" stroke="#000" strokeWidth="3.2"/>
                  <ellipse cx="53" cy="32" rx="9" ry="11" fill="#FFEB3B"/>
                  <ellipse cx="53" cy="33" rx="7" ry="9" fill="#FFF9C4" opacity="0.6"/>
                  {/* Vertical slit pupil */}
                  <rect x="51" y="29" width="4" height="11" rx="2" fill="#000"/>
                  <ellipse cx="52" cy="29" rx="2.2" ry="3" fill="#fff"/>
                  <circle cx="52" cy="27" r="1.2" fill="#fff"/>
                  
                  {/* Arched eyebrows on black fur */}
                  <path d="M 18 22 Q 27 19 35 22" stroke="#4a4a4a" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  <path d="M 45 22 Q 53 19 62 22" stroke="#4a4a4a" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                </>
              )}
              
              {expression === 'happy' && (
                <>
                  {/* Left eye */}
                  <ellipse cx="27" cy="31" rx="11" ry="13" fill="#FFD700" stroke="#000" strokeWidth="3.2"/>
                  <ellipse cx="27" cy="32" rx="9" ry="11" fill="#FFEB3B"/>
                  <ellipse cx="27" cy="33" rx="7" ry="9" fill="#FFF9C4" opacity="0.6"/>
                  <rect x="25.5" y="29" width="3" height="10" rx="1.5" fill="#000"/>
                  <ellipse cx="26.5" cy="29" rx="2" ry="2.5" fill="#fff"/>
                  <circle cx="26.5" cy="27.5" r="1" fill="#fff"/>
                  
                  {/* Right eye */}
                  <ellipse cx="53" cy="31" rx="11" ry="13" fill="#FFD700" stroke="#000" strokeWidth="3.2"/>
                  <ellipse cx="53" cy="32" rx="9" ry="11" fill="#FFEB3B"/>
                  <ellipse cx="53" cy="33" rx="7" ry="9" fill="#FFF9C4" opacity="0.6"/>
                  <rect x="51.5" y="29" width="3" height="10" rx="1.5" fill="#000"/>
                  <ellipse cx="52.5" cy="29" rx="2" ry="2.5" fill="#fff"/>
                  <circle cx="52.5" cy="27.5" r="1" fill="#fff"/>
                </>
              )}
              
              {expression === 'plotting' && (
                <>
                  {/* Narrowed cat eyes - slitted */}
                  <ellipse cx="28" cy="28" rx="10" ry="4" fill="#FFD700" stroke="#000" strokeWidth="3"/>
                  <ellipse cx="52" cy="28" rx="10" ry="4" fill="#FFD700" stroke="#000" strokeWidth="3"/>
                  {/* Thin vertical slits */}
                  <ellipse cx="28" cy="28" rx="1" ry="3" fill="#000"/>
                  <ellipse cx="52" cy="28" rx="1" ry="3" fill="#000"/>
                  {/* Devious eyebrows */}
                  <path d="M 18 20 L 36 18" stroke="#4a4a4a" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M 62 20 L 44 18" stroke="#4a4a4a" strokeWidth="2.5" strokeLinecap="round"/>
                </>
              )}
              
              {expression === 'sleepy' && (
                <>
                  {/* Closed eyes - curved lines */}
                  <path d="M 18 28 Q 28 32 38 28" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round"/>
                  <path d="M 42 28 Q 52 32 62 28" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round"/>
                  {/* Z's for sleeping */}
                  <text x="60" y="22" fill="#FFF" fontSize="12" fontFamily="Arial Black" stroke="#000" strokeWidth="1.5">Z</text>
                  <text x="66" y="16" fill="#FFF" fontSize="9" fontFamily="Arial Black" stroke="#000" strokeWidth="1">z</text>
                </>
              )}
              
              {expression === 'surprised' && (
                <>
                  {/* HUGE surprised cat eyes - fully dilated pupils */}
                  <ellipse cx="28" cy="28" rx="12" ry="14" fill="#FFD700" stroke="#000" strokeWidth="3"/>
                  <ellipse cx="52" cy="28" rx="12" ry="14" fill="#FFD700" stroke="#000" strokeWidth="3"/>
                  {/* Fully round dilated pupils - surprised cat! */}
                  <circle cx="28" cy="28" r="7" fill="#000"/>
                  <circle cx="52" cy="28" r="7" fill="#000"/>
                  {/* Sparkles */}
                  <circle cx="30" cy="25" r="3" fill="#fff"/>
                  <circle cx="54" cy="25" r="3" fill="#fff"/>
                </>
              )}
            </g>
            
            {/* BIGGER Kawaii blush marks - super pink and adorable */}
            <ellipse cx="12" cy="35" rx="8" ry="5" fill="#FF69B4" opacity="0.9" stroke="#FF1493" strokeWidth="1"/>
            <ellipse cx="68" cy="35" rx="8" ry="5" fill="#FF69B4" opacity="0.9" stroke="#FF1493" strokeWidth="1"/>
            {/* Extra sparkle on blush */}
            <circle cx="10" cy="34" r="2" fill="#FFB6C1" opacity="0.8"/>
            <circle cx="70" cy="34" r="2" fill="#FFB6C1" opacity="0.8"/>
            
            {/* Cute triangular nose - REPOSITIONED LOWER */}
            <circle cx="40" cy="40" r="3" fill="#FF69B4" stroke="#000" strokeWidth="2.2"/>
            <ellipse cx="40" cy="39.5" rx="1.5" ry="1.2" fill="#FFF" opacity="0.8"/>
            
            {/* Sanrio-style mouth - REPOSITIONED LOWER */}
            <g>
              {expression === 'mischievous' && (
                <>
                  {/* W-shaped cat smile */}
                  <path d="M 31 44 L 37 47 L 40 46 L 43 47 L 49 44" stroke="#000" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Cute fangs */}
                  <path d="M 37 47 L 37 49" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M 43 47 L 43 49" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round"/>
                </>
              )}
              {expression === 'happy' && (
                <>
                  {/* Big curved smile */}
                  <path d="M 30 44 Q 40 50 50 44" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  {/* Inner mouth detail */}
                  <path d="M 33 45 Q 40 49 47 45" stroke="#2a2a2a" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5"/>
                  {/* Tiny tongue */}
                  <ellipse cx="40" cy="48" rx="2.5" ry="2" fill="#FF69B4"/>
                </>
              )}
              {expression === 'plotting' && (
                <>
                  {/* Smirk */}
                  <path d="M 33 45 Q 38 47 43 45" stroke="#000" strokeWidth="2.8" fill="none" strokeLinecap="round"/>
                </>
              )}
              {expression === 'sleepy' && (
                <>
                  {/* Small o mouth */}
                  <ellipse cx="40" cy="46" rx="2" ry="2.5" fill="#000"/>
                </>
              )}
              {expression === 'surprised' && (
                <>
                  {/* Big O mouth */}
                  <ellipse cx="40" cy="46" rx="4" ry="6" fill="#000" stroke="#000" strokeWidth="2"/>
                </>
              )}
            </g>
            
            {/* Arms/front legs - chubby and super cute */}
            <g>
              <ellipse cx="20" cy="76" rx="10" ry="8" fill="#1a1a1a" stroke="#000" strokeWidth="3"/>
              <ellipse cx="60" cy="76" rx="10" ry="8" fill="#1a1a1a" stroke="#000" strokeWidth="3"/>
              {/* ADORABLE heart-shaped paw pads - pink toe beans! */}
              <ellipse cx="20" cy="78" rx="5" ry="3" fill="#FFB6C1" opacity="0.9"/>
              <ellipse cx="60" cy="78" rx="5" ry="3" fill="#FFB6C1" opacity="0.9"/>
              {/* Individual toe beans - larger and cuter */}
              <circle cx="17" cy="75" r="1.8" fill="#FFB6C1"/>
              <circle cx="23" cy="75" r="1.8" fill="#FFB6C1"/>
              <circle cx="20" cy="73" r="1.5" fill="#FFB6C1"/>
              <circle cx="57" cy="75" r="1.8" fill="#FFB6C1"/>
              <circle cx="63" cy="75" r="1.8" fill="#FFB6C1"/>
              <circle cx="60" cy="73" r="1.5" fill="#FFB6C1"/>
            </g>
            
            {/* Back legs with walking animation - cuter */}
            <ellipse 
              cx="28" 
              cy={104 + (isMoving ? Math.sin(Date.now() / 100) * 2 : 0)} 
              rx="7" 
              ry="8" 
              fill="#1a1a1a" 
              stroke="#000" 
              strokeWidth="3"
            />
            <ellipse 
              cx="52" 
              cy={104 + (isMoving ? Math.sin(Date.now() / 100 + Math.PI) * 2 : 0)} 
              rx="7" 
              ry="8" 
              fill="#1a1a1a" 
              stroke="#000" 
              strokeWidth="3"
            />
            
            {/* Paw pads on back legs - pink toe beans */}
            <ellipse cx="28" cy={106 + (isMoving ? Math.sin(Date.now() / 100) * 2 : 0)} rx="3.5" ry="2.5" fill="#FFB6C1" opacity="0.8"/>
            <ellipse cx="52" cy={106 + (isMoving ? Math.sin(Date.now() / 100 + Math.PI) * 2 : 0)} rx="3.5" ry="2.5" fill="#FFB6C1" opacity="0.8"/>
          </svg>
          
          {/* Tail - curvy and animated */}
          <svg 
            width="50" 
            height="70" 
            viewBox="0 0 50 70" 
            className="absolute -right-8 top-12"
            style={{ 
              animation: isMoving ? 'tail-swish 0.6s ease-in-out infinite' : 'tail-swish 2s ease-in-out infinite'
            }}
          >
            <path 
              d="M 10 10 Q 20 20 15 35 Q 10 50 20 60" 
              stroke="#1a1a1a" 
              strokeWidth="12" 
              fill="none" 
              strokeLinecap="round"
            />
            <path 
              d="M 10 10 Q 20 20 15 35 Q 10 50 20 60" 
              stroke="#000" 
              strokeWidth="15" 
              fill="none" 
              strokeLinecap="round"
              opacity="0.4"
            />
            {/* Subtle highlights on tail */}
            <ellipse cx="12" cy="15" rx="3" ry="1.5" fill="#3a3a3a" transform="rotate(-20 12 15)" opacity="0.5"/>
            <ellipse cx="17" cy="28" rx="2.5" ry="1.5" fill="#3a3a3a" transform="rotate(10 17 28)" opacity="0.5"/>
            <ellipse cx="13" cy="42" rx="2.5" ry="1.5" fill="#3a3a3a" transform="rotate(-15 13 42)" opacity="0.5"/>
          </svg>
        </div>
        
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
