export function Cloud({ x, y, size = 'medium', variant = 1 }: { x: number; y: number; size?: 'small' | 'medium' | 'large'; variant?: 1 | 2 | 3 }) {
  const sizes = {
    small: { w: 200, h: 120 },
    medium: { w: 280, h: 160 },
    large: { w: 360, h: 200 }
  };
  
  const { w, h } = sizes[size];
  
  return (
    <div className="absolute" style={{ left: x, top: y, animation: 'float 4s ease-in-out infinite' }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        {/* Variant 1: Classic 3-puff cloud */}
        {variant === 1 && (
          <>
            <ellipse cx={w * 0.2} cy={h * 0.65} rx={w * 0.15} ry={h * 0.3} fill="#fff" stroke="#000" strokeWidth="5"/>
            {/* Center puff - at least 2x larger */}
            <ellipse cx={w * 0.5} cy={h * 0.5} rx={w * 0.35} ry={h * 0.45} fill="#fff" stroke="#000" strokeWidth="5"/>
            <ellipse cx={w * 0.8} cy={h * 0.65} rx={w * 0.15} ry={h * 0.3} fill="#fff" stroke="#000" strokeWidth="5"/>
            {/* Eyes on center puff */}
            <ellipse cx={w * 0.46} cy={h * 0.48} rx="4" ry="7" fill="#000"/>
            <ellipse cx={w * 0.54} cy={h * 0.48} rx="4" ry="7" fill="#000"/>
          </>
        )}
        
        {/* Variant 2: 2-puff cloud - one dominant center */}
        {variant === 2 && (
          <>
            {/* Center puff - at least 2x larger */}
            <ellipse cx={w * 0.45} cy={h * 0.52} rx={w * 0.35} ry={h * 0.45} fill="#fff" stroke="#000" strokeWidth="5"/>
            <ellipse cx={w * 0.75} cy={h * 0.65} rx={w * 0.16} ry={h * 0.3} fill="#fff" stroke="#000" strokeWidth="5"/>
            {/* Eyes on center puff */}
            <ellipse cx={w * 0.42} cy={h * 0.5} rx="4" ry="7" fill="#000"/>
            <ellipse cx={w * 0.49} cy={h * 0.5} rx="4" ry="7" fill="#000"/>
          </>
        )}
        
        {/* Variant 3: Single large puff */}
        {variant === 3 && (
          <>
            {/* One big fluffy puff */}
            <ellipse cx={w * 0.5} cy={h * 0.5} rx={w * 0.4} ry={h * 0.48} fill="#fff" stroke="#000" strokeWidth="5"/>
            {/* Eyes on center puff */}
            <ellipse cx={w * 0.46} cy={h * 0.48} rx="4" ry="7" fill="#000"/>
            <ellipse cx={w * 0.54} cy={h * 0.48} rx="4" ry="7" fill="#000"/>
          </>
        )}
      </svg>
    </div>
  );
}

export function GrassTuft({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  const w = 40 * size;
  const h = 30 * size;
  const sw = 2.5 * size;
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        {/* Main grass blades */}
        <path d={`M ${5 * size} ${30 * size} Q ${5 * size} ${15 * size} ${8 * size} ${10 * size} Q ${10 * size} ${5 * size} ${12 * size} ${10 * size} Q ${13 * size} ${15 * size} ${13 * size} ${30 * size}`} fill="#76c442" stroke="#000" strokeWidth={sw}/>
        <path d={`M ${15 * size} ${30 * size} Q ${15 * size} ${12 * size} ${18 * size} ${8 * size} Q ${20 * size} ${3 * size} ${22 * size} ${8 * size} Q ${23 * size} ${12 * size} ${23 * size} ${30 * size}`} fill="#5fb534" stroke="#000" strokeWidth={sw}/>
        <path d={`M ${25 * size} ${30 * size} Q ${25 * size} ${18 * size} ${27 * size} ${13 * size} Q ${29 * size} ${8 * size} ${31 * size} ${13 * size} Q ${32 * size} ${18 * size} ${32 * size} ${30 * size}`} fill="#76c442" stroke="#000" strokeWidth={sw}/>
        
        {/* Highlight details on grass blades */}
        <path d={`M ${8 * size} ${22 * size} Q ${9 * size} ${16 * size} ${10 * size} ${12 * size}`} stroke="#8dd35f" strokeWidth={1.2 * size} fill="none" opacity="0.6"/>
        <path d={`M ${19 * size} ${20 * size} Q ${20 * size} ${14 * size} ${21 * size} ${10 * size}`} stroke="#7ac850" strokeWidth={1.2 * size} fill="none" opacity="0.6"/>
        <path d={`M ${28 * size} ${24 * size} Q ${29 * size} ${18 * size} ${30 * size} ${14 * size}`} stroke="#8dd35f" strokeWidth={1.2 * size} fill="none" opacity="0.6"/>
      </svg>
    </div>
  );
}

export function Tree({ x, y, variant = 1, size = 2.5 }: { x: number; y: number; variant?: 1 | 2; size?: number }) {
  if (variant === 1) {
    const w = 80 * size;
    const h = 120 * size;
    const sw = 4 * size;
    
    return (
      <div className="absolute" style={{ left: x, top: y }}>
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
          {/* Trunk - extends to bottom */}
          <rect x={32 * size} y={70 * size} width={16 * size} height={50 * size} fill="#8B4513" stroke="#000" strokeWidth={sw} rx={2 * size}/>
          
          {/* Foliage - three circles */}
          <circle cx={40 * size} cy={35 * size} r={25 * size} fill="#4CAF50" stroke="#000" strokeWidth={sw}/>
          <circle cx={25 * size} cy={50 * size} r={22 * size} fill="#66BB6A" stroke="#000" strokeWidth={sw}/>
          <circle cx={55 * size} cy={50 * size} r={22 * size} fill="#66BB6A" stroke="#000" strokeWidth={sw}/>
        </svg>
      </div>
    );
  }
  
  const w = 70 * size;
  const h = 110 * size;
  const sw = 4 * size;
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
        {/* Trunk - extends to bottom */}
        <rect x={28 * size} y={65 * size} width={14 * size} height={45 * size} fill="#A0522D" stroke="#000" strokeWidth={sw} rx={2 * size}/>
        
        {/* Foliage - stacked triangular shape */}
        <polygon points={`${35 * size},${15 * size} ${10 * size},${45 * size} ${60 * size},${45 * size}`} fill="#228B22" stroke="#000" strokeWidth={sw}/>
        <polygon points={`${35 * size},${30 * size} ${15 * size},${55 * size} ${55 * size},${55 * size}`} fill="#2E7D32" stroke="#000" strokeWidth={sw}/>
        <polygon points={`${35 * size},${45 * size} ${20 * size},${65 * size} ${50 * size},${65 * size}`} fill="#388E3C" stroke="#000" strokeWidth={sw}/>
      </svg>
    </div>
  );
}

export function Mountain({ x, width, height, color = '#8E9AAF', snowCap = true }: { x: number; width: number; height: number; color?: string; snowCap?: boolean }) {
  return (
    <div className="absolute bottom-0" style={{ left: x }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
        {/* Main mountain shape - triangular */}
        <path 
          d={`M 0 ${height} L ${width / 2} ${height * 0.2} L ${width} ${height} Z`}
          fill={color}
          stroke="#000"
          strokeWidth="5"
        />
        
        {/* Mountain shading - darker side */}
        <path 
          d={`M ${width / 2} ${height * 0.2} L ${width} ${height} L ${width * 0.7} ${height} Z`}
          fill="#000"
          opacity="0.15"
        />
        
        {/* Snow cap */}
        {snowCap && (
          <>
            <path 
              d={`M ${width * 0.38} ${height * 0.38} L ${width / 2} ${height * 0.2} L ${width * 0.62} ${height * 0.38} Z`}
              fill="#FFFFFF"
              stroke="#000"
              strokeWidth="4"
            />
            {/* Snow highlights */}
            <ellipse 
              cx={width / 2} 
              cy={height * 0.28} 
              rx={width * 0.08} 
              ry={height * 0.05} 
              fill="#FFFFFF"
              opacity="0.6"
            />
          </>
        )}
      </svg>
    </div>
  );
}

export function ForestTree({ x, y, variant = 1, size = 1 }: { x: number; y: number; variant?: 1 | 2 | 3; size?: number }) {
  const colors = [
    { trunk: '#654321', foliage: '#2D5016', highlight: '#3D6B1F' },
    { trunk: '#5D4037', foliage: '#33691E', highlight: '#4A7C2B' },
    { trunk: '#6D4C41', foliage: '#1B5E20', highlight: '#2E6B26' }
  ];
  
  const colorSet = colors[variant - 1];
  const width = 120 * size;
  const height = 220 * size;
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
        {/* Tree trunk - much thicker */}
        <rect 
          x={width * 0.42} 
          y={height * 0.55} 
          width={width * 0.16} 
          height={height * 0.45} 
          fill={colorSet.trunk} 
          stroke="#000" 
          strokeWidth={5 * size} 
          rx={3 * size}
        />
        
        {/* Trunk texture */}
        <rect 
          x={width * 0.44} 
          y={height * 0.6} 
          width={width * 0.05} 
          height={height * 0.35} 
          fill="#000" 
          opacity="0.2"
        />
        
        {/* Bottom foliage layer */}
        <polygon 
          points={`${width * 0.5},${height * 0.5} ${width * 0.1},${height * 0.7} ${width * 0.9},${height * 0.7}`}
          fill={colorSet.foliage} 
          stroke="#000" 
          strokeWidth={5 * size}
        />
        
        {/* Middle-bottom foliage layer */}
        <polygon 
          points={`${width * 0.5},${height * 0.38} ${width * 0.15},${height * 0.58} ${width * 0.85},${height * 0.58}`}
          fill={colorSet.foliage} 
          stroke="#000" 
          strokeWidth={5 * size}
        />
        
        {/* Middle foliage layer */}
        <polygon 
          points={`${width * 0.5},${height * 0.28} ${width * 0.2},${height * 0.48} ${width * 0.8},${height * 0.48}`}
          fill={colorSet.foliage} 
          stroke="#000" 
          strokeWidth={5 * size}
        />
        
        {/* Top foliage layer */}
        <polygon 
          points={`${width * 0.5},${height * 0.15} ${width * 0.28},${height * 0.35} ${width * 0.72},${height * 0.35}`}
          fill={colorSet.foliage} 
          stroke="#000" 
          strokeWidth={5 * size}
        />
        
        {/* Tree top point */}
        <polygon 
          points={`${width * 0.5},${height * 0.05} ${width * 0.38},${height * 0.22} ${width * 0.62},${height * 0.22}`}
          fill={colorSet.foliage} 
          stroke="#000" 
          strokeWidth={5 * size}
        />
        
        {/* Highlight on foliage - left side */}
        <polygon 
          points={`${width * 0.5},${height * 0.2} ${width * 0.35},${height * 0.38} ${width * 0.5},${height * 0.38}`}
          fill={colorSet.highlight} 
          opacity="0.5"
        />
        <polygon 
          points={`${width * 0.5},${height * 0.35} ${width * 0.35},${height * 0.52} ${width * 0.5},${height * 0.52}`}
          fill={colorSet.highlight} 
          opacity="0.4"
        />
      </svg>
    </div>
  );
}

export function Hill({ x, width, height, color = '#7CB342' }: { x: number; width: number; height: number; color?: string }) {
  return (
    <div className="absolute bottom-0" style={{ left: x }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
        <ellipse 
          cx={width / 2} 
          cy={height} 
          rx={width / 2} 
          ry={height} 
          fill={color} 
          stroke="#000" 
          strokeWidth="4"
        />
        {/* Grass texture on hill */}
        <ellipse 
          cx={width / 2} 
          cy={height * 0.85} 
          rx={width * 0.4} 
          ry={height * 0.3} 
          fill={color} 
          opacity="0.3"
          filter="brightness(1.2)"
        />
        {/* Shadow detail */}
        <ellipse 
          cx={width * 0.3} 
          cy={height * 0.95} 
          rx={width * 0.25} 
          ry={height * 0.15} 
          fill="#000" 
          opacity="0.1"
        />
      </svg>
    </div>
  );
}

// Rolling Hills Background - Orange County inspired
export function RollingHills({ gameWidth, groundY }: { gameWidth: number; groundY: number }) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Far distant hills - very light */}
      <div className="absolute bottom-0 w-full" style={{ height: groundY }}>
        <Hill x={-200} width={800} height={180} color="#B8D4A8" />
        <Hill x={400} width={900} height={200} color="#A8C998" />
        <Hill x={1000} width={700} height={160} color="#B8D4A8" />
        <Hill x={1500} width={850} height={190} color="#A8C998" />
      </div>
      
      {/* Mid-distance hills - medium tone */}
      <div className="absolute bottom-0 w-full" style={{ height: groundY }}>
        <Hill x={-100} width={700} height={240} color="#90B87F" />
        <Hill x={500} width={800} height={260} color="#88B077" />
        <Hill x={1100} width={750} height={230} color="#90B87F" />
        <Hill x={1600} width={680} height={250} color="#88B077" />
      </div>
      
      {/* Near hills - darker green */}
      <div className="absolute bottom-0 w-full" style={{ height: groundY }}>
        <Hill x={100} width={600} height={280} color="#7CB342" />
        <Hill x={600} width={700} height={300} color="#73A839" />
        <Hill x={1200} width={650} height={270} color="#7CB342" />
      </div>
    </div>
  );
}

export function Rock({ x, y, size = 'medium' }: { x: number; y: number; size?: 'small' | 'medium' | 'large' }) {
  const sizes = {
    small: 40,
    medium: 60,
    large: 80
  };
  
  const s = sizes[size];
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={s} height={s * 0.8} viewBox={`0 0 ${s} ${s * 0.8}`} style={{ display: 'block' }}>
        <ellipse 
          cx={s / 2} 
          cy={s * 0.65} 
          rx={s * 0.4} 
          ry={s * 0.35} 
          fill="#9E9E9E" 
          stroke="#000" 
          strokeWidth="3"
        />
        <ellipse 
          cx={s / 2} 
          cy={s * 0.6} 
          rx={s * 0.3} 
          ry={s * 0.25} 
          fill="#BDBDBD"
        />
      </svg>
    </div>
  );
}

export function Bush({ x, y, size = 2.5 }: { x: number; y: number; size?: number }) {
  const w = 70 * size;
  const h = 50 * size;
  const sw = 3 * size;
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
        <circle cx={20 * size} cy={30 * size} r={18 * size} fill="#43A047" stroke="#000" strokeWidth={sw}/>
        <circle cx={35 * size} cy={25 * size} r={20 * size} fill="#4CAF50" stroke="#000" strokeWidth={sw}/>
        <circle cx={50 * size} cy={30 * size} r={18 * size} fill="#43A047" stroke="#000" strokeWidth={sw}/>
        
        {/* Leaf texture details */}
        <circle cx={20 * size} cy={28 * size} r={10 * size} fill="#5cb85c" opacity="0.4"/>
        <circle cx={35 * size} cy={22 * size} r={12 * size} fill="#66BB6A" opacity="0.4"/>
        <circle cx={50 * size} cy={28 * size} r={10 * size} fill="#5cb85c" opacity="0.4"/>
        
        {/* Berries */}
        <circle cx={25 * size} cy={28 * size} r={4 * size} fill="#F44336" stroke="#000" strokeWidth={2 * size}/>
        <circle cx={45 * size} cy={25 * size} r={4 * size} fill="#F44336" stroke="#000" strokeWidth={2 * size}/>
        <circle cx={32 * size} cy={32 * size} r={3 * size} fill="#E53935" stroke="#000" strokeWidth={1.5 * size}/>
        
        {/* Highlights on berries */}
        <circle cx={24 * size} cy={27 * size} r={1.5 * size} fill="#FFCDD2"/>
        <circle cx={44 * size} cy={24 * size} r={1.5 * size} fill="#FFCDD2"/>
      </svg>
    </div>
  );
}

export function MushroomHouse({ x, y, color = '#FF6B9D', variant = 1 }: { x: number; y: number; color?: string; variant?: 1 | 2 | 3 }) {
  const variants = {
    1: { capColor: '#FF6B9D', spotColor: '#FFE5EC', stemColor: '#FFF5E1', accentColor: '#FF1493' },
    2: { capColor: '#9D4EDD', spotColor: '#E0AAFF', stemColor: '#FFF8DC', accentColor: '#7C3AED' },
    3: { capColor: '#06FFA5', spotColor: '#CCFFF4', stemColor: '#FFFACD', accentColor: '#00D68F' }
  };
  
  const { capColor, spotColor, stemColor, accentColor } = variants[variant];
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width="440" height="480" viewBox="-20 0 440 480" style={{ display: 'block' }}>
        {/* Ground/Shadow */}
        <ellipse cx="200" cy="465" rx="130" ry="20" fill="#000" opacity="0.15"/>
        
        {/* Fence - decorative pickets */}
        <g>
          <rect x="20" y="390" width="15" height="60" fill="#FFF" stroke="#000" strokeWidth="4" rx="3"/>
          <rect x="50" y="390" width="15" height="60" fill="#FFF" stroke="#000" strokeWidth="4" rx="3"/>
          <rect x="80" y="390" width="15" height="60" fill="#FFF" stroke="#000" strokeWidth="4" rx="3"/>
          <rect x="285" y="390" width="15" height="60" fill="#FFF" stroke="#000" strokeWidth="4" rx="3"/>
          <rect x="315" y="390" width="15" height="60" fill="#FFF" stroke="#000" strokeWidth="4" rx="3"/>
          <rect x="345" y="390" width="15" height="60" fill="#FFF" stroke="#000" strokeWidth="4" rx="3"/>
          <line x1="10" y1="410" x2="110" y2="410" stroke="#000" strokeWidth="5"/>
          <line x1="270" y1="410" x2="370" y2="410" stroke="#000" strokeWidth="5"/>
        </g>
        
        {/* Base/Ground around house */}
        <ellipse cx="200" cy="440" rx="110" ry="35" fill="#8B7355" stroke="#000" strokeWidth="5"/>
        
        {/* LAYER 1: Mushroom Cap Top - larger rounded triangular/conical shape, extends down to cover gills */}
        <path 
          d="M 200 35 
             C 200 35 370 70 395 145 
             C 408 180 408 225 402 255 
             C 395 278 382 285 370 285 
             L 30 285 
             C 18 285 5 278 -2 255 
             C -8 225 -8 180 5 145 
             C 30 70 200 35 200 35 Z" 
          fill={capColor} 
          stroke="#000" 
          strokeWidth="6"
        />
        
        {/* Cap shine/highlight for depth */}
        <ellipse cx="145" cy="95" rx="60" ry="38" fill="#FFF" opacity="0.25"/>
        
        {/* Cap texture lines radiating from center top */}
        <path d="M 200 45 L 55 195" stroke={accentColor} strokeWidth="2.5" opacity="0.2"/>
        <path d="M 200 45 L 95 250" stroke={accentColor} strokeWidth="2.5" opacity="0.2"/>
        <path d="M 200 45 L 345 195" stroke={accentColor} strokeWidth="2.5" opacity="0.2"/>
        <path d="M 200 45 L 305 250" stroke={accentColor} strokeWidth="2.5" opacity="0.2"/>
        <path d="M 200 45 L 20 155" stroke={accentColor} strokeWidth="2.5" opacity="0.2"/>
        <path d="M 200 45 L 380 155" stroke={accentColor} strokeWidth="2.5" opacity="0.2"/>
        
        {/* Spots on cap - repositioned for larger conical shape */}
        <circle cx="105" cy="125" r="30" fill={spotColor} stroke="#000" strokeWidth="4"/>
        <circle cx="295" cy="120" r="26" fill={spotColor} stroke="#000" strokeWidth="4"/>
        <circle cx="200" cy="80" r="34" fill={spotColor} stroke="#000" strokeWidth="4"/>
        <circle cx="150" cy="155" r="24" fill={spotColor} stroke="#000" strokeWidth="4"/>
        <circle cx="250" cy="150" r="24" fill={spotColor} stroke="#000" strokeWidth="4"/>
        <circle cx="65" cy="180" r="26" fill={spotColor} stroke="#000" strokeWidth="4"/>
        <circle cx="335" cy="175" r="26" fill={spotColor} stroke="#000" strokeWidth="4"/>
        <circle cx="120" cy="215" r="20" fill={spotColor} stroke="#000" strokeWidth="3"/>
        <circle cx="280" cy="210" r="20" fill={spotColor} stroke="#000" strokeWidth="3"/>
        <circle cx="200" cy="125" r="26" fill={spotColor} stroke="#000" strokeWidth="3"/>
        <circle cx="45" cy="230" r="18" fill={spotColor} stroke="#000" strokeWidth="3"/>
        <circle cx="355" cy="228" r="18" fill={spotColor} stroke="#000" strokeWidth="3"/>
        <circle cx="85" cy="255" r="16" fill={spotColor} stroke="#000" strokeWidth="3"/>
        <circle cx="315" cy="253" r="16" fill={spotColor} stroke="#000" strokeWidth="3"/>
        
        {/* Smaller decorative spots */}
        <circle cx="145" cy="100" r="13" fill={spotColor} stroke="#000" strokeWidth="2"/>
        <circle cx="255" cy="95" r="13" fill={spotColor} stroke="#000" strokeWidth="2"/>
        <circle cx="80" cy="150" r="15" fill={spotColor} stroke="#000" strokeWidth="2"/>
        <circle cx="320" cy="145" r="15" fill={spotColor} stroke="#000" strokeWidth="2"/>
        <circle cx="170" cy="185" r="12" fill={spotColor} stroke="#000" strokeWidth="2"/>
        <circle cx="230" cy="180" r="12" fill={spotColor} stroke="#000" strokeWidth="2"/>
        <circle cx="135" cy="245" r="14" fill={spotColor} stroke="#000" strokeWidth="2"/>
        <circle cx="265" cy="242" r="14" fill={spotColor} stroke="#000" strokeWidth="2"/>
        <circle cx="200" cy="190" r="11" fill={spotColor} stroke="#000" strokeWidth="2"/>
        <circle cx="60" cy="205" r="10" fill={spotColor} stroke="#000" strokeWidth="2"/>
        <circle cx="340" cy="203" r="10" fill={spotColor} stroke="#000" strokeWidth="2"/>
        
        {/* LAYER 2: Cap underside with gills - like a roof overhang, behind the house */}
        <ellipse cx="200" cy="235" rx="180" ry="30" fill={stemColor} opacity="0.7" stroke="#000" strokeWidth="4"/>
        
        {/* Gill lines under cap - radial pattern */}
        <path d="M 25 245 Q 200 225 375 245" stroke="#000" strokeWidth="2" opacity="0.3" fill="none"/>
        <path d="M 35 250 Q 200 230 365 250" stroke="#000" strokeWidth="2" opacity="0.3" fill="none"/>
        <path d="M 45 255 Q 200 235 355 255" stroke="#000" strokeWidth="2" opacity="0.3" fill="none"/>
        {/* Vertical gill details */}
        <line x1="100" y1="225" x2="95" y2="255" stroke="#000" strokeWidth="1.5" opacity="0.25"/>
        <line x1="150" y1="220" x2="145" y2="255" stroke="#000" strokeWidth="1.5" opacity="0.25"/>
        <line x1="200" y1="215" x2="200" y2="255" stroke="#000" strokeWidth="1.5" opacity="0.25"/>
        <line x1="250" y1="220" x2="255" y2="255" stroke="#000" strokeWidth="1.5" opacity="0.25"/>
        <line x1="300" y1="225" x2="305" y2="255" stroke="#000" strokeWidth="1.5" opacity="0.25"/>
        
        {/* Main Stem/House Body */}
        <rect x="100" y="240" width="200" height="200" fill={stemColor} stroke="#000" strokeWidth="6" rx="10"/>
        
        {/* Wood plank texture on house */}
        <line x1="105" y1="280" x2="295" y2="280" stroke="#E6D5B8" strokeWidth="2" opacity="0.5"/>
        <line x1="105" y1="320" x2="295" y2="320" stroke="#E6D5B8" strokeWidth="2" opacity="0.5"/>
        <line x1="105" y1="360" x2="295" y2="360" stroke="#E6D5B8" strokeWidth="2" opacity="0.5"/>
        <line x1="105" y1="400" x2="295" y2="400" stroke="#E6D5B8" strokeWidth="2" opacity="0.5"/>
        
        {/* Chimney with smoke */}
        <rect x="240" y="160" width="40" height="80" fill="#8B4513" stroke="#000" strokeWidth="5" rx="2"/>
        <rect x="235" y="155" width="50" height="15" fill="#A0522D" stroke="#000" strokeWidth="4" rx="2"/>
        
        {/* Smoke puffs - animated style */}
        <circle cx="260" cy="140" r="12" fill="#E0E0E0" stroke="#000" strokeWidth="3" opacity="0.8"/>
        <circle cx="255" cy="120" r="14" fill="#F0F0F0" stroke="#000" strokeWidth="3" opacity="0.7"/>
        <circle cx="265" cy="100" r="10" fill="#E0E0E0" stroke="#000" strokeWidth="3" opacity="0.6"/>
        
        {/* Door - ornate arched door */}
        <path d="M 155 350 Q 155 310 200 310 Q 245 310 245 350 L 245 440 L 155 440 Z" fill="#8B4513" stroke="#000" strokeWidth="5"/>
        
        {/* Door panels */}
        <rect x="165" y="330" width="30" height="40" fill="#A0522D" stroke="#000" strokeWidth="3" rx="3"/>
        <rect x="205" y="330" width="30" height="40" fill="#A0522D" stroke="#000" strokeWidth="3" rx="3"/>
        <rect x="165" y="380" width="30" height="40" fill="#A0522D" stroke="#000" strokeWidth="3" rx="3"/>
        <rect x="205" y="380" width="30" height="40" fill="#A0522D" stroke="#000" strokeWidth="3" rx="3"/>
        
        {/* Door knob */}
        <circle cx="225" cy="390" r="7" fill="#FFD700" stroke="#000" strokeWidth="3"/>
        
        {/* Door hinges */}
        <rect x="150" y="335" width="8" height="15" fill="#4A4A4A" stroke="#000" strokeWidth="2" rx="2"/>
        <rect x="150" y="385" width="8" height="15" fill="#4A4A4A" stroke="#000" strokeWidth="2" rx="2"/>
        
        {/* Mail slot */}
        <rect x="175" y="360" width="50" height="8" fill="#4A4A4A" stroke="#000" strokeWidth="2" rx="1"/>
        
        {/* Windows - large with shutters, spread out to avoid door overlap */}
        {/* Left window - moved further left */}
        <rect x="108" y="270" width="50" height="60" fill="#87CEEB" stroke="#000" strokeWidth="5" rx="5"/>
        <line x1="133" y1="270" x2="133" y2="330" stroke="#000" strokeWidth="4"/>
        <line x1="108" y1="300" x2="158" y2="300" stroke="#000" strokeWidth="4"/>
        <rect x="98" y="275" width="8" height="50" fill={accentColor} stroke="#000" strokeWidth="3" rx="2"/>
        <rect x="160" y="275" width="8" height="50" fill={accentColor} stroke="#000" strokeWidth="3" rx="2"/>
        
        {/* Right window - moved further right */}
        <rect x="242" y="270" width="50" height="60" fill="#87CEEB" stroke="#000" strokeWidth="5" rx="5"/>
        <line x1="267" y1="270" x2="267" y2="330" stroke="#000" strokeWidth="4"/>
        <line x1="242" y1="300" x2="292" y2="300" stroke="#000" strokeWidth="4"/>
        <rect x="232" y="275" width="8" height="50" fill={accentColor} stroke="#000" strokeWidth="3" rx="2"/>
        <rect x="294" y="275" width="8" height="50" fill={accentColor} stroke="#000" strokeWidth="3" rx="2"/>
        
        {/* Flower boxes under windows - repositioned */}
        <rect x="98" y="330" width="70" height="20" fill="#8B4513" stroke="#000" strokeWidth="3" rx="2"/>
        <circle cx="113" cy="330" r="8" fill="#FF69B4" stroke="#000" strokeWidth="2"/>
        <circle cx="133" cy="330" r="8" fill="#FFD700" stroke="#000" strokeWidth="2"/>
        <circle cx="153" cy="330" r="8" fill="#FF69B4" stroke="#000" strokeWidth="2"/>
        
        <rect x="232" y="330" width="70" height="20" fill="#8B4513" stroke="#000" strokeWidth="3" rx="2"/>
        <circle cx="247" cy="330" r="8" fill="#FFA500" stroke="#000" strokeWidth="2"/>
        <circle cx="267" cy="330" r="8" fill="#FF1493" stroke="#000" strokeWidth="2"/>
        <circle cx="287" cy="330" r="8" fill="#FFA500" stroke="#000" strokeWidth="2"/>
      </svg>
    </div>
  );
}

// Beach Environment Components
export function PalmTree({ x, y, size = 2 }: { x: number; y: number; size?: number }) {
  const w = 160 * size;
  const h = 200 * size;
  const sw = 4 * size;
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={w} height={h} viewBox={`0 0 160 200`} style={{ display: 'block', overflow: 'visible' }}>
        {/* Shadow at base */}
        <ellipse cx={80 * size} cy={195 * size} rx={30 * size} ry={8 * size} fill="#000" opacity="0.2"/>
        
        {/* Trunk - solid and chunky */}
        <path 
          d={`M ${70 * size} ${200 * size} 
              L ${68 * size} ${160 * size}
              Q ${65 * size} ${120 * size} ${70 * size} ${80 * size}
              Q ${72 * size} ${50 * size} ${78 * size} ${35 * size}
              L ${82 * size} ${35 * size}
              Q ${88 * size} ${50 * size} ${90 * size} ${80 * size}
              Q ${95 * size} ${120 * size} ${92 * size} ${160 * size}
              L ${90 * size} ${200 * size} Z`}
          fill="#D2691E"
          stroke="#000"
          strokeWidth={sw}
        />
        
        {/* Trunk highlight - left side */}
        <path 
          d={`M ${73 * size} ${190 * size} 
              L ${71 * size} ${160 * size}
              Q ${69 * size} ${120 * size} ${73 * size} ${90 * size}
              Q ${74 * size} ${60 * size} ${78 * size} ${45 * size}
              L ${76 * size} ${50 * size}
              Q ${72 * size} ${70 * size} ${71 * size} ${100 * size}
              Q ${68 * size} ${140 * size} ${70 * size} ${180 * size} Z`}
          fill="#CD853F"
          opacity="0.7"
        />
        
        {/* Trunk rings/texture */}
        <ellipse cx={80 * size} cy={170 * size} rx={11 * size} ry={6 * size} fill="none" stroke="#8B4513" strokeWidth={2.5 * size} opacity="0.6"/>
        <ellipse cx={79 * size} cy={140 * size} rx={10 * size} ry={5 * size} fill="none" stroke="#8B4513" strokeWidth={2.5 * size} opacity="0.6"/>
        <ellipse cx={80 * size} cy={110 * size} rx={9 * size} ry={5 * size} fill="none" stroke="#8B4513" strokeWidth={2.5 * size} opacity="0.6"/>
        <ellipse cx={82 * size} cy={80 * size} rx={8 * size} ry={4 * size} fill="none" stroke="#8B4513" strokeWidth={2.5 * size} opacity="0.6"/>
        <ellipse cx={80 * size} cy={55 * size} rx={7 * size} ry={4 * size} fill="none" stroke="#8B4513" strokeWidth={2 * size} opacity="0.6"/>
        
        {/* Palm fronds - back layer (darker, more spread out) */}
        {/* Far left frond */}
        <ellipse cx={15 * size} cy={35 * size} rx={42 * size} ry={15 * size} fill="#2E7D32" stroke="#000" strokeWidth={sw} transform={`rotate(-55 ${15 * size} ${35 * size})`}/>
        {/* Left frond */}
        <ellipse cx={35 * size} cy={25 * size} rx={45 * size} ry={16 * size} fill="#388E3C" stroke="#000" strokeWidth={sw} transform={`rotate(-35 ${35 * size} ${25 * size})`}/>
        {/* Far right frond */}
        <ellipse cx={145 * size} cy={35 * size} rx={42 * size} ry={15 * size} fill="#2E7D32" stroke="#000" strokeWidth={sw} transform={`rotate(55 ${145 * size} ${35 * size})`}/>
        {/* Right frond */}
        <ellipse cx={125 * size} cy={25 * size} rx={45 * size} ry={16 * size} fill="#388E3C" stroke="#000" strokeWidth={sw} transform={`rotate(35 ${125 * size} ${25 * size})`}/>
        
        {/* Center coconut cluster */}
        <circle cx={75 * size} cy={40 * size} r={8 * size} fill="#8B4513" stroke="#000" strokeWidth={2.5 * size}/>
        <circle cx={85 * size} cy={38 * size} r={8 * size} fill="#A0522D" stroke="#000" strokeWidth={2.5 * size}/>
        <circle cx={80 * size} cy={48 * size} r={7 * size} fill="#8B4513" stroke="#000" strokeWidth={2.5 * size}/>
        {/* Coconut highlights */}
        <circle cx={77 * size} cy={38 * size} r={3 * size} fill="#CD853F" opacity="0.6"/>
        <circle cx={87 * size} cy={36 * size} r={3 * size} fill="#D2691E" opacity="0.6"/>
        
        {/* Palm fronds - front layer (brighter, fanned out) */}
        {/* Top center frond */}
        <ellipse cx={80 * size} cy={5 * size} rx={48 * size} ry={17 * size} fill="#4CAF50" stroke="#000" strokeWidth={sw}/>
        {/* Left-center frond */}
        <ellipse cx={50 * size} cy={15 * size} rx={46 * size} ry={16 * size} fill="#43A047" stroke="#000" strokeWidth={sw} transform={`rotate(-25 ${50 * size} ${15 * size})`}/>
        {/* Right-center frond */}
        <ellipse cx={110 * size} cy={15 * size} rx={46 * size} ry={16 * size} fill="#43A047" stroke="#000" strokeWidth={sw} transform={`rotate(25 ${110 * size} ${15 * size})`}/>
        
        {/* Frond texture/veins - center lines */}
        <line x1={40 * size} y1={5 * size} x2={120 * size} y2={5 * size} stroke="#2E7D32" strokeWidth={2.5 * size} opacity="0.5"/>
        
        {/* Frond highlights */}
        <ellipse cx={80 * size} cy={5 * size} rx={22 * size} ry={7 * size} fill="#66BB6A" opacity="0.4"/>
        <ellipse cx={50 * size} cy={13 * size} rx={20 * size} ry={7 * size} fill="#66BB6A" opacity="0.35" transform={`rotate(-25 ${50 * size} ${13 * size})`}/>
        <ellipse cx={110 * size} cy={13 * size} rx={20 * size} ry={7 * size} fill="#66BB6A" opacity="0.35" transform={`rotate(25 ${110 * size} ${13 * size})`}/>
      </svg>
    </div>
  );
}

export function Seashell({ x, y, variant = 1 }: { x: number; y: number; variant?: 1 | 2 | 3 }) {
  const shells = {
    1: { color: '#FFB6C1', size: 30 },
    2: { color: '#FF69B4', size: 25 },
    3: { color: '#FFA07A', size: 28 }
  };
  
  const { color, size } = shells[variant];
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={size * 1.5} height={size} viewBox={`0 0 ${size * 1.5} ${size}`}>
        {variant === 1 && (
          <>
            <path d={`M ${size * 0.75} 0 L ${size * 1.5} ${size} L 0 ${size} Z`} fill={color} stroke="#000" strokeWidth="3"/>
            <line x1={size * 0.75} y1="0" x2={size * 0.75} y2={size} stroke="#000" strokeWidth="2" opacity="0.5"/>
            <line x1={size * 0.5} y1={size * 0.33} x2={size * 1} y2={size} stroke="#000" strokeWidth="2" opacity="0.5"/>
            <line x1={size * 0.25} y1={size * 0.67} x2={size * 1.25} y2={size} stroke="#000" strokeWidth="2" opacity="0.5"/>
          </>
        )}
        {variant === 2 && (
          <>
            <ellipse cx={size * 0.75} cy={size * 0.6} rx={size * 0.6} ry={size * 0.5} fill={color} stroke="#000" strokeWidth="3"/>
            <circle cx={size * 0.75} cy={size * 0.4} r={size * 0.15} fill="#FFE4E1" stroke="#000" strokeWidth="2"/>
          </>
        )}
        {variant === 3 && (
          <>
            <path d={`M ${size * 0.75} 0 Q ${size * 1.2} ${size * 0.3} ${size * 1.3} ${size * 0.8} L ${size * 0.2} ${size * 0.8} Q ${size * 0.3} ${size * 0.3} ${size * 0.75} 0`} fill={color} stroke="#000" strokeWidth="3"/>
            <path d={`M ${size * 0.75} 0 L ${size * 0.75} ${size * 0.8}`} stroke="#000" strokeWidth="2" opacity="0.4"/>
          </>
        )}
      </svg>
    </div>
  );
}

export function Wave({ x, y, width }: { x: number; y: number; width: number }) {
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={width} height="50" viewBox={`0 0 ${width} 50`}>
        {/* Main wave body - foam */}
        <path 
          d={`M 0 25 Q ${width * 0.25} 15 ${width * 0.5} 25 T ${width} 25 L ${width} 50 L 0 50 Z`}
          fill="#B3E5FC"
          stroke="#000"
          strokeWidth="4"
          opacity="0.85"
          style={{ animation: 'gentle-sway 3s ease-in-out infinite' }}
        />
        
        {/* Wave crest - white foam */}
        <path 
          d={`M 0 28 Q ${width * 0.25} 20 ${width * 0.5} 28 T ${width} 28`}
          fill="none"
          stroke="#FFF"
          strokeWidth="4"
          opacity="0.95"
          strokeLinecap="round"
          style={{ animation: 'gentle-sway 3s ease-in-out infinite reverse' }}
        />
        
        {/* Foam bubbles */}
        <circle cx={width * 0.15} cy="30" r="3" fill="#FFF" stroke="#000" strokeWidth="1.5" opacity="0.9"/>
        <circle cx={width * 0.35} cy="28" r="2.5" fill="#FFF" stroke="#000" strokeWidth="1.5" opacity="0.85"/>
        <circle cx={width * 0.55} cy="31" r="3.5" fill="#FFF" stroke="#000" strokeWidth="1.5" opacity="0.9"/>
        <circle cx={width * 0.75} cy="29" r="2" fill="#FFF" stroke="#000" strokeWidth="1.5" opacity="0.8"/>
        <circle cx={width * 0.9} cy="32" r="2.8" fill="#FFF" stroke="#000" strokeWidth="1.5" opacity="0.85"/>
        
        {/* Additional small bubbles */}
        <circle cx={width * 0.22} cy="33" r="1.5" fill="#FFF" opacity="0.9"/>
        <circle cx={width * 0.45} cy="34" r="1.8" fill="#FFF" opacity="0.85"/>
        <circle cx={width * 0.68} cy="32" r="1.5" fill="#FFF" opacity="0.9"/>
        <circle cx={width * 0.82} cy="35" r="1.2" fill="#FFF" opacity="0.8"/>
      </svg>
    </div>
  );
}

// Water Channel Component - for foreground valleys
export function WaterChannel({ y, width = window.innerWidth, height = 150 }: { y: number; width?: number; height?: number }) {
  return (
    <div className="absolute left-0" style={{ top: y, width: '100%' }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
        {/* Main water body */}
        <rect x="0" y="0" width={width} height={height} fill="#4DD0E1" stroke="#000" strokeWidth="5"/>
        
        {/* Water shine/reflection */}
        <ellipse cx={width * 0.3} cy={height * 0.3} rx={width * 0.2} ry={height * 0.15} fill="#FFF" opacity="0.3"/>
        <ellipse cx={width * 0.7} cy={height * 0.4} rx={width * 0.15} ry={height * 0.12} fill="#FFF" opacity="0.25"/>
        
        {/* Animated wave lines */}
        <path 
          d={`M 0 ${height * 0.3} Q ${width * 0.2} ${height * 0.25} ${width * 0.4} ${height * 0.3} T ${width * 0.8} ${height * 0.3} T ${width} ${height * 0.3}`}
          fill="none"
          stroke="#26C6DA"
          strokeWidth="3"
          opacity="0.6"
          style={{ animation: 'gentle-sway 4s ease-in-out infinite' }}
        />
        <path 
          d={`M 0 ${height * 0.5} Q ${width * 0.25} ${height * 0.45} ${width * 0.5} ${height * 0.5} T ${width} ${height * 0.5}`}
          fill="none"
          stroke="#00ACC1"
          strokeWidth="3"
          opacity="0.5"
          style={{ animation: 'gentle-sway 5s ease-in-out infinite reverse' }}
        />
        <path 
          d={`M 0 ${height * 0.7} Q ${width * 0.3} ${height * 0.65} ${width * 0.6} ${height * 0.7} T ${width} ${height * 0.7}`}
          fill="none"
          stroke="#0097A7"
          strokeWidth="3"
          opacity="0.4"
          style={{ animation: 'gentle-sway 6s ease-in-out infinite' }}
        />
      </svg>
    </div>
  );
}

// Duffy Boat Component - LARGE cute Disney-style boat for FOREGROUND
export function DuffyBoat({ startX, y, duration = 25, delay = 0, name = "DUFFY", scale = 1.0 }: { startX: number; y: number; duration?: number; delay?: number; name?: string; scale?: number }) {
  return (
    <div
      className="absolute"
      style={{
        left: `${startX}px`,
        top: `${y}px`,
        animation: `fly-across ${duration}s linear infinite ${delay}s`,
      }}
    >
      <svg width={600 * scale} height={380 * scale} viewBox="0 0 600 380">
        {/* Motor splash and wake at STERN (back/left side where flag pole is) */}
        <g>
          {/* Churning water from motor - simple cohesive effect */}
          <ellipse cx="45" cy="310" rx="35" ry="22" fill="#E1F5FE" stroke="#000" strokeWidth="5" opacity="0.6">
            <animate attributeName="rx" values="35;42;35" dur="0.8s" repeatCount="indefinite"/>
            <animate attributeName="ry" values="22;28;22" dur="0.8s" repeatCount="indefinite"/>
          </ellipse>
          <ellipse cx="50" cy="305" rx="28" ry="18" fill="#B3E5FC" stroke="#000" strokeWidth="4" opacity="0.7">
            <animate attributeName="rx" values="28;35;28" dur="0.7s" repeatCount="indefinite" begin="0.2s"/>
            <animate attributeName="ry" values="18;23;18" dur="0.7s" repeatCount="indefinite" begin="0.2s"/>
          </ellipse>
          
          {/* Foam bubbles - all moving together cohesively */}
          <circle cx="35" cy="315" r="8" fill="#FFF" stroke="#000" strokeWidth="2.5" opacity="0.8">
            <animate attributeName="r" values="8;11;8" dur="0.6s" repeatCount="indefinite"/>
          </circle>
          <circle cx="55" cy="318" r="6" fill="#FFF" stroke="#000" strokeWidth="2" opacity="0.75">
            <animate attributeName="r" values="6;9;6" dur="0.65s" repeatCount="indefinite" begin="0.15s"/>
          </circle>
          <circle cx="42" cy="305" r="7" fill="#FFF" stroke="#000" strokeWidth="2.5" opacity="0.7">
            <animate attributeName="r" values="7;10;7" dur="0.7s" repeatCount="indefinite" begin="0.3s"/>
          </circle>
          <circle cx="58" cy="310" r="5" fill="#FFF" stroke="#000" strokeWidth="2" opacity="0.65">
            <animate attributeName="r" values="5;8;5" dur="0.6s" repeatCount="indefinite" begin="0.1s"/>
          </circle>
          
          {/* Wake trail extending behind */}
          <ellipse cx="15" cy="318" rx="25" ry="15" fill="#B3E5FC" stroke="#000" strokeWidth="4" opacity="0.45"/>
          <ellipse cx="0" cy="320" rx="20" ry="12" fill="#E1F5FE" stroke="#000" strokeWidth="3" opacity="0.35"/>
        </g>
        
        {/* Boat hull - larger and more detailed */}
        <path 
          d="M 80 240 Q 70 285 80 305 L 520 305 Q 530 285 520 240 Z"
          fill="#E74C3C"
          stroke="#000"
          strokeWidth="8"
        />
        
        {/* Hull stripe detail */}
        <path 
          d="M 85 250 L 515 250"
          stroke="#C0392B"
          strokeWidth="6"
        />
        <path 
          d="M 82 270 L 518 270"
          stroke="#FF6B6B"
          strokeWidth="4"
        />
        
        {/* Hull shine/highlight */}
        <ellipse cx="300" cy="265" rx="180" ry="30" fill="#FF8787" opacity="0.5"/>
        
        {/* Boat deck/interior */}
        <rect x="95" y="195" width="410" height="55" fill="#FFD93D" stroke="#000" strokeWidth="7" rx="8"/>
        
        {/* Deck wood planks */}
        <line x1="100" y1="210" x2="500" y2="210" stroke="#F4C542" strokeWidth="3" opacity="0.6"/>
        <line x1="100" y1="225" x2="500" y2="225" stroke="#F4C542" strokeWidth="3" opacity="0.6"/>
        <line x1="100" y1="240" x2="500" y2="240" stroke="#F4C542" strokeWidth="3" opacity="0.6"/>
        
        {/* Seats - multiple rows */}
        <rect x="120" y="200" width="90" height="38" fill="#4ECDC4" stroke="#000" strokeWidth="6" rx="5"/>
        <rect x="255" y="200" width="90" height="38" fill="#4ECDC4" stroke="#000" strokeWidth="6" rx="5"/>
        <rect x="390" y="200" width="90" height="38" fill="#4ECDC4" stroke="#000" strokeWidth="6" rx="5"/>
        
        {/* Seat cushion details */}
        <line x1="125" y1="220" x2="205" y2="220" stroke="#5FD4C6" strokeWidth="3" opacity="0.7"/>
        <line x1="260" y1="220" x2="340" y2="220" stroke="#5FD4C6" strokeWidth="3" opacity="0.7"/>
        <line x1="395" y1="220" x2="475" y2="220" stroke="#5FD4C6" strokeWidth="3" opacity="0.7"/>
        
        {/* Striped canopy/awning - MUCH BIGGER */}
        <ellipse cx="300" cy="105" rx="220" ry="65" fill="#FFF" stroke="#000" strokeWidth="8"/>
        <ellipse cx="300" cy="105" rx="220" ry="65" fill="url(#duffyStripes)" opacity="0.75"/>
        
        {/* Canopy scalloped edge detail */}
        <path 
          d="M 85 135 Q 100 145 120 135 Q 145 125 170 135 Q 195 145 220 135 Q 245 125 270 135 Q 295 145 320 135 Q 345 125 370 135 Q 395 145 420 135 Q 445 125 470 135 Q 490 145 515 135"
          stroke="#000"
          strokeWidth="5"
          fill="none"
        />
        
        {/* Canopy support poles - thicker */}
        <rect x="105" y="105" width="8" height="95" fill="#8B4513" stroke="#000" strokeWidth="5" rx="2"/>
        <rect x="487" y="105" width="8" height="95" fill="#8B4513" stroke="#000" strokeWidth="5" rx="2"/>
        
        {/* Decorative bunting flags */}
        <path d="M 110 115 L 490 115" stroke="#000" strokeWidth="3"/>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const colors = ['#FF6B9D', '#FFD93D', '#4ECDC4', '#9D4EDD'];
          const x = 130 + i * 50;
          return (
            <g key={i}>
              <polygon 
                points={`${x},115 ${x-12},115 ${x-6},135`}
                fill={colors[i % colors.length]}
                stroke="#000"
                strokeWidth="2.5"
              />
            </g>
          );
        })}
        
        {/* Life preserver on side */}
        <circle cx="530" cy="225" r="25" fill="#FF6B6B" stroke="#000" strokeWidth="6"/>
        <circle cx="530" cy="225" r="18" fill="none" stroke="#FFF" strokeWidth="8"/>
        <line x1="530" y1="200" x2="530" y2="250" stroke="#FFF" strokeWidth="5"/>
        <line x1="505" y1="225" x2="555" y2="225" stroke="#FFF" strokeWidth="5"/>
        
        {/* Captain - larger and more detailed */}
        <g>
          {/* Captain's body */}
          <circle cx="170" cy="175" r="28" fill="#FFD1DC" stroke="#000" strokeWidth="6"/>
          {/* Captain's hat */}
          <ellipse cx="170" cy="155" rx="22" ry="8" fill="#FFF" stroke="#000" strokeWidth="5"/>
          <rect x="155" y="152" width="30" height="15" fill="#FFF" stroke="#000" strokeWidth="5" rx="3"/>
          {/* Hat stripe */}
          <rect x="155" y="160" width="30" height="4" fill="#4169E1"/>
          {/* Face */}
          <circle cx="165" cy="170" r="3.5" fill="#000"/>
          <circle cx="175" cy="170" r="3.5" fill="#000"/>
          <path d="M 163 180 Q 170 185 177 180" stroke="#000" strokeWidth="3.5" fill="none"/>
          {/* Blush */}
          <ellipse cx="158" cy="176" rx="4" ry="2.5" fill="#FF69B4" opacity="0.6"/>
          <ellipse cx="182" cy="176" rx="4" ry="2.5" fill="#FF69B4" opacity="0.6"/>
        </g>
        
        {/* Steering wheel - larger */}
        <circle cx="240" cy="205" r="22" fill="none" stroke="#8B4513" strokeWidth="7"/>
        <line x1="240" y1="183" x2="240" y2="227" stroke="#8B4513" strokeWidth="5"/>
        <line x1="218" y1="205" x2="262" y2="205" stroke="#8B4513" strokeWidth="5"/>
        <circle cx="240" cy="205" r="8" fill="#A0522D" stroke="#8B4513" strokeWidth="4"/>
        
        {/* Passengers - multiple cute characters */}
        <g>
          {/* Passenger 1 */}
          <circle cx="305" cy="180" r="26" fill="#B4E7FF" stroke="#000" strokeWidth="6"/>
          <circle cx="300" cy="175" r="3" fill="#000"/>
          <circle cx="310" cy="175" r="3" fill="#000"/>
          <path d="M 300 185 Q 305 190 310 185" stroke="#000" strokeWidth="3" fill="none"/>
          {/* Hat */}
          <ellipse cx="305" cy="160" rx="18" ry="6" fill="#FF69B4" stroke="#000" strokeWidth="4"/>
          <ellipse cx="305" cy="150" rx="10" ry="12" fill="#FF69B4" stroke="#000" strokeWidth="4"/>
          
          {/* Passenger 2 */}
          <circle cx="430" cy="182" r="26" fill="#FFE5B4" stroke="#000" strokeWidth="6"/>
          <circle cx="425" cy="177" r="3" fill="#000"/>
          <circle cx="435" cy="177" r="3" fill="#000"/>
          <ellipse cx="430" cy="188" rx="4" ry="6" fill="#000"/>
          {/* Sunglasses */}
          <rect x="418" y="172" width="10" height="8" fill="#000" opacity="0.8" rx="2"/>
          <rect x="432" y="172" width="10" height="8" fill="#000" opacity="0.8" rx="2"/>
          <line x1="428" y1="176" x2="432" y2="176" stroke="#000" strokeWidth="3"/>
        </g>
        
        {/* Flag pole on back - taller */}
        <rect x="543" y="140" width="7" height="115" fill="#000"/>
        <path d="M 543 140 L 580 155 L 543 170 Z" fill="#FF69B4" stroke="#000" strokeWidth="5"/>
        {/* Flag detail */}
        <circle cx="560" cy="155" r="6" fill="#FFF" stroke="#000" strokeWidth="2"/>
        
        {/* Boat name plate */}
        <rect x="200" y="280" width="200" height="22" fill="#FFF" stroke="#000" strokeWidth="5" rx="4"/>
        <text x="300" y="296" textAnchor="middle" fontSize="14" fontFamily="Impact, sans-serif" fill="#000">{name}</text>
        
        {/* Stripe pattern definition */}
        <defs>
          <pattern id="duffyStripes" patternUnits="userSpaceOnUse" width="40" height="40" patternTransform="rotate(45)">
            <rect width="20" height="40" fill="#FF6B9D"/>
            <rect x="20" width="20" height="40" fill="#FFF"/>
          </pattern>
        </defs>
      </svg>
    </div>
  );
}

export function SandDune({ x, width, height }: { x: number; width: number; height: number }) {
  return (
    <div className="absolute bottom-0" style={{ left: x }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
        <ellipse 
          cx={width / 2} 
          cy={height} 
          rx={width / 2} 
          ry={height} 
          fill="#F4E4C1" 
          stroke="#000" 
          strokeWidth="4"
        />
        {/* Sand texture highlights */}
        <ellipse 
          cx={width * 0.35} 
          cy={height * 0.85} 
          rx={width * 0.2} 
          ry={height * 0.15} 
          fill="#FFF" 
          opacity="0.2"
        />
        <ellipse 
          cx={width * 0.65} 
          cy={height * 0.9} 
          rx={width * 0.15} 
          ry={height * 0.1} 
          fill="#F5DEB3" 
          opacity="0.3"
        />
      </svg>
    </div>
  );
}

export function BeachUmbrella({ x, y, color = '#FF6B9D' }: { x: number; y: number; color?: string }) {
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width="100" height="120" viewBox="0 0 100 120" style={{ display: 'block' }}>
        {/* Umbrella pole */}
        <rect x="47" y="40" width="6" height="80" fill="#8B7355" stroke="#000" strokeWidth="3" rx="2"/>
        
        {/* Pole highlight */}
        <rect x="48" y="45" width="2" height="70" fill="#A0826D" opacity="0.6"/>
        
        {/* Umbrella canopy - striped pattern */}
        <defs>
          <pattern id={`umbrellaStripes-${color}`} patternUnits="userSpaceOnUse" width="16" height="16" patternTransform="rotate(0)">
            <rect width="8" height="16" fill={color}/>
            <rect x="8" width="8" height="16" fill="#FFF"/>
          </pattern>
        </defs>
        
        {/* Canopy base */}
        <ellipse cx="50" cy="40" rx="45" ry="25" fill={`url(#umbrellaStripes-${color})`} stroke="#000" strokeWidth="4"/>
        
        {/* Canopy segments - scalloped edge */}
        <path d="M 8 40 Q 10 30 20 35 Q 30 32 40 35 Q 50 30 60 35 Q 70 32 80 35 Q 90 30 92 40" 
          fill="none" stroke="#000" strokeWidth="3"/>
        
        {/* Umbrella top finial */}
        <circle cx="50" cy="20" r="8" fill={color} stroke="#000" strokeWidth="3"/>
        <circle cx="50" cy="20" r="3" fill="#FFF" opacity="0.8"/>
        
        {/* Shadow under umbrella */}
        <ellipse cx="50" cy="120" rx="35" ry="8" fill="#000" opacity="0.2"/>
        
        {/* Beach towel under umbrella (optional) */}
        <rect x="20" y="110" width="60" height="8" fill="#26C6DA" stroke="#000" strokeWidth="2" rx="2"/>
        <line x1="20" y1="114" x2="80" y2="114" stroke="#FFF" strokeWidth="1.5" opacity="0.6"/>
      </svg>
    </div>
  );
}

// Office Environment Components
export function OfficeBuilding({ x, y, floors = 5 }: { x: number; y: number; floors?: number }) {
  const width = 200;
  const height = 60 + floors * 50;
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
        {/* Main building */}
        <rect x="10" y="0" width="180" height={height - 60} fill="#B0BEC5" stroke="#000" strokeWidth="5"/>
        
        {/* Building entrance/base */}
        <rect x="0" y={height - 60} width="200" height="60" fill="#78909C" stroke="#000" strokeWidth="5"/>
        
        {/* Windows grid */}
        {Array.from({ length: floors }).map((_, floor) => (
          <g key={floor}>
            {Array.from({ length: 4 }).map((_, col) => (
              <rect
                key={`${floor}-${col}`}
                x={25 + col * 40}
                y={15 + floor * 50}
                width="30"
                height="35"
                fill="#87CEEB"
                stroke="#000"
                strokeWidth="3"
              />
            ))}
          </g>
        ))}
        
        {/* Door */}
        <rect x="75" y={height - 50} width="50" height="45" fill="#5D4037" stroke="#000" strokeWidth="4" rx="3"/>
        <circle cx="110" cy={height - 27} r="4" fill="#FFD700" stroke="#000" strokeWidth="2"/>
        
        {/* Sign */}
        <rect x="40" y={height - 55} width="120" height="20" fill="#FF6F00" stroke="#000" strokeWidth="3" rx="2"/>
        <text x="100" y={height - 40} textAnchor="middle" fill="#FFF" fontSize="12" fontFamily="Impact, sans-serif">ORANGE COUNTY LAW</text>
      </svg>
    </div>
  );
}

export function TrafficCone({ x, y }: { x: number; y: number }) {
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width="40" height="50" viewBox="0 0 40 50">
        {/* Base */}
        <rect x="5" y="42" width="30" height="8" fill="#2C3E50" stroke="#000" strokeWidth="3" rx="2"/>
        
        {/* Cone */}
        <path d="M 20 5 L 35 42 L 5 42 Z" fill="#FF6F00" stroke="#000" strokeWidth="3"/>
        
        {/* White stripes */}
        <path d="M 13 20 L 27 20 L 29 28 L 11 28 Z" fill="#FFF" stroke="#000" strokeWidth="2"/>
        <path d="M 9 35 L 31 35 L 33 42 L 7 42 Z" fill="#FFF" stroke="#000" strokeWidth="2"/>
      </svg>
    </div>
  );
}

export function Fence({ x, y, panels = 5 }: { x: number; y: number; panels?: number }) {
  const width = panels * 50;
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={width} height="80" viewBox={`0 0 ${width} 80`}>
        {/* Horizontal rails */}
        <rect x="0" y="15" width={width} height="8" fill="#8D6E63" stroke="#000" strokeWidth="3"/>
        <rect x="0" y="40" width={width} height="8" fill="#8D6E63" stroke="#000" strokeWidth="3"/>
        
        {/* Vertical posts */}
        {Array.from({ length: panels + 1 }).map((_, i) => (
          <g key={i}>
            <rect x={i * 50} y="0" width="12" height="70" fill="#6D4C41" stroke="#000" strokeWidth="3" rx="2"/>
            {/* Post cap */}
            <circle cx={i * 50 + 6} cy="0" r="8" fill="#5D4037" stroke="#000" strokeWidth="3"/>
          </g>
        ))}
      </svg>
    </div>
  );
}

// Theme Park Environment Components
export function ThemeParkCastle({ x, y }: { x: number; y: number }) {
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width="300" height="400" viewBox="0 0 300 400" style={{ display: 'block' }}>
        {/* Main castle body */}
        <rect x="80" y="200" width="140" height="200" fill="#FFB3D9" stroke="#000" strokeWidth="5"/>
        
        {/* Castle towers - left */}
        <rect x="20" y="150" width="60" height="250" fill="#FFB3D9" stroke="#000" strokeWidth="5"/>
        {/* Castle towers - right */}
        <rect x="220" y="150" width="60" height="250" fill="#FFB3D9" stroke="#000" strokeWidth="5"/>
        
        {/* Tower tops - conical */}
        <path d="M 20 150 L 50 50 L 80 150 Z" fill="#9D4EDD" stroke="#000" strokeWidth="5"/>
        <path d="M 220 150 L 250 50 L 280 150 Z" fill="#9D4EDD" stroke="#000" strokeWidth="5"/>
        
        {/* Main spire */}
        <path d="M 100 200 L 150 80 L 200 200 Z" fill="#7B2CBF" stroke="#000" strokeWidth="5"/>
        <circle cx="150" cy="80" r="15" fill="#FFD700" stroke="#000" strokeWidth="4"/>
        <path d="M 150 65 L 147 50 L 150 52 L 153 50 Z" fill="#FFD700" stroke="#000" strokeWidth="2"/>
        
        {/* Windows */}
        {[120, 160].map((yPos, i) => (
          <g key={i}>
            <rect x="120" y={yPos + 200} width="25" height="35" fill="#87CEEB" stroke="#000" strokeWidth="3" rx="12"/>
            <rect x="155" y={yPos + 200} width="25" height="35" fill="#87CEEB" stroke="#000" strokeWidth="3" rx="12"/>
            <line x1="132.5" y1={yPos + 200} x2="132.5" y2={yPos + 235} stroke="#000" strokeWidth="2"/>
            <line x1="167.5" y1={yPos + 200} x2="167.5" y2={yPos + 235} stroke="#000" strokeWidth="2"/>
          </g>
        ))}
        
        {/* Tower windows */}
        <ellipse cx="50" cy="220" rx="12" ry="18" fill="#87CEEB" stroke="#000" strokeWidth="3"/>
        <ellipse cx="250" cy="220" rx="12" ry="18" fill="#87CEEB" stroke="#000" strokeWidth="3"/>
        
        {/* Door */}
        <rect x="130" y="340" width="40" height="60" fill="#6D4C41" stroke="#000" strokeWidth="4" rx="20"/>
        <circle cx="160" cy="370" r="4" fill="#FFD700" stroke="#000" strokeWidth="2"/>
        
        {/* Bricks texture */}
        {[0, 1, 2, 3].map((row) => (
          <g key={row} opacity="0.2">
            <line x1="80" y1={220 + row * 40} x2="220" y2={220 + row * 40} stroke="#000" strokeWidth="2"/>
          </g>
        ))}
        
        {/* Flags on towers */}
        <rect x="45" y="35" width="3" height="25" fill="#000"/>
        <path d="M 48 35 L 68 42 L 48 50 Z" fill="#FF6B9D" stroke="#000" strokeWidth="2"/>
        <rect x="245" y="35" width="3" height="25" fill="#000"/>
        <path d="M 248 35 L 268 42 L 248 50 Z" fill="#FF6B9D" stroke="#000" strokeWidth="2"/>
      </svg>
    </div>
  );
}

export function RollerCoaster({ x, y, width = 600 }: { x: number; y: number; width?: number }) {
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={width} height="300" viewBox={`0 0 ${width} 300`} style={{ display: 'block' }}>
        {/* Support structure */}
        {[0.1, 0.25, 0.4, 0.55, 0.7, 0.85].map((pos, i) => {
          const trackHeight = pos < 0.5 
            ? 80 + Math.sin(pos * Math.PI * 4) * 40
            : 80 + Math.sin((1 - pos) * Math.PI * 4) * 40;
          return (
            <g key={i}>
              <rect 
                x={width * pos - 5} 
                y={trackHeight} 
                width="10" 
                height={300 - trackHeight} 
                fill="#E74C3C" 
                stroke="#000" 
                strokeWidth="4"
              />
              {/* Cross bracing */}
              {i < 5 && (
                <line 
                  x1={width * pos + 5} 
                  y1={trackHeight + 20} 
                  x2={width * (pos + 0.15) - 5} 
                  y2={(pos + 0.15) < 0.5 
                    ? 80 + Math.sin((pos + 0.15) * Math.PI * 4) * 40 + 20
                    : 80 + Math.sin((1 - (pos + 0.15)) * Math.PI * 4) * 40 + 20} 
                  stroke="#E74C3C" 
                  strokeWidth="3"
                />
              )}
            </g>
          );
        })}
        
        {/* Track - complete loop that connects back to itself */}
        <path 
          d={`M 20 120 Q ${width * 0.15} 60 ${width * 0.25} 80 Q ${width * 0.35} 100 ${width * 0.45} 40 T ${width * 0.65} 80 Q ${width * 0.75} 120 ${width * 0.9} 130 Q ${width - 30} 125 ${width - 20} 120 L ${width - 20} 135 Q ${width - 30} 140 ${width * 0.9} 145 Q ${width * 0.75} 155 ${width * 0.65} 195 T ${width * 0.45} 155 Q ${width * 0.35} 195 ${width * 0.25} 175 Q ${width * 0.15} 155 20 135 Z`}
          fill="none"
          stroke="#3498DB"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Track rails */}
        <path 
          d={`M 20 124 Q ${width * 0.15} 64 ${width * 0.25} 84 Q ${width * 0.35} 104 ${width * 0.45} 44 T ${width * 0.65} 84 Q ${width * 0.75} 124 ${width * 0.9} 134 Q ${width - 30} 129 ${width - 20} 124`}
          fill="none"
          stroke="#000"
          strokeWidth="3"
        />
        <path 
          d={`M 20 116 Q ${width * 0.15} 56 ${width * 0.25} 76 Q ${width * 0.35} 96 ${width * 0.45} 36 T ${width * 0.65} 76 Q ${width * 0.75} 116 ${width * 0.9} 126 Q ${width - 30} 121 ${width - 20} 116`}
          fill="none"
          stroke="#000"
          strokeWidth="3"
        />
        
        {/* Roller coaster car - animated along the track */}
        <g style={{ animation: 'coaster-move 6s ease-in-out infinite' }}>
          <rect x={width * 0.4} y="35" width="60" height="40" fill="#FF6B9D" stroke="#000" strokeWidth="4" rx="8"/>
          <rect x={width * 0.4 + 5} y="40" width="50" height="25" fill="#FFD93D" stroke="#000" strokeWidth="3" rx="5"/>
          {/* Passengers */}
          <circle cx={width * 0.4 + 15} cy="52" r="6" fill="#FFDAB9" stroke="#000" strokeWidth="2"/>
          <circle cx={width * 0.4 + 35} cy="52" r="6" fill="#FFDAB9" stroke="#000" strokeWidth="2"/>
          {/* Wheels */}
          <circle cx={width * 0.4 + 15} cy="80" r="6" fill="#2C3E50" stroke="#000" strokeWidth="3"/>
          <circle cx={width * 0.4 + 45} cy="80" r="6" fill="#2C3E50" stroke="#000" strokeWidth="3"/>
          {/* Safety bar */}
          <rect x={width * 0.4 + 3} y="57" width="54" height="3" fill="#000" opacity="0.7" rx="1"/>
        </g>
      </svg>
    </div>
  );
}

export function FerrisWheel({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  const radius = 80 * size;
  const centerX = 100 * size;
  const centerY = 100 * size;
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width={200 * size} height={240 * size} viewBox={`0 0 ${200 * size} ${240 * size}`} style={{ display: 'block' }}>
        {/* Support structure - STATIONARY */}
        <line x1={centerX} y1={centerY + radius + 10} x2={centerX - 40 * size} y2={220 * size} stroke="#E74C3C" strokeWidth={8 * size}/>
        <line x1={centerX} y1={centerY + radius + 10} x2={centerX + 40 * size} y2={220 * size} stroke="#E74C3C" strokeWidth={8 * size}/>
        <rect x={centerX - 45 * size} y={220 * size} width={90 * size} height={15 * size} fill="#2C3E50" stroke="#000" strokeWidth={4 * size}/>
        
        {/* Rotating wheel group */}
        <g style={{ animation: 'ferris-spin 20s linear infinite', transformOrigin: `${centerX}px ${centerY}px` }}>
          {/* Main wheel circle */}
          <circle cx={centerX} cy={centerY} r={radius} fill="none" stroke="#FFD93D" strokeWidth={6 * size}/>
          
          {/* Spokes */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x2 = centerX + Math.cos(rad) * radius;
            const y2 = centerY + Math.sin(rad) * radius;
            return (
              <line 
                key={i}
                x1={centerX} 
                y1={centerY} 
                x2={x2} 
                y2={y2} 
                stroke="#9D4EDD" 
                strokeWidth={4 * size}
              />
            );
          })}
          
          {/* Gondolas - with counter-rotation to keep them upright */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const gx = centerX + Math.cos(rad) * radius;
            const gy = centerY + Math.sin(rad) * radius;
            const colors = ['#FF6B9D', '#4ECDC4', '#FFD93D', '#9D4EDD', '#FF6B9D', '#4ECDC4', '#FFD93D', '#9D4EDD'];
            return (
              <g key={i}>
                <line x1={gx} y1={gy} x2={gx} y2={gy + 15 * size} stroke="#000" strokeWidth={2 * size}/>
                {/* Counter-rotating gondola to stay upright */}
                <g style={{ animation: 'ferris-spin 20s linear infinite reverse', transformOrigin: `${gx}px ${gy + 15 * size}px` }}>
                  <rect x={gx - 15 * size} y={gy + 15 * size} width={30 * size} height={25 * size} fill={colors[i]} stroke="#000" strokeWidth={3 * size} rx={3 * size}/>
                  <rect x={gx - 13 * size} y={gy + 17 * size} width={26 * size} height={15 * size} fill="#87CEEB" stroke="#000" strokeWidth={2 * size} opacity="0.7"/>
                </g>
              </g>
            );
          })}
        </g>
        
        {/* Center hub - STATIONARY */}
        <circle cx={centerX} cy={centerY} r={12 * size} fill="#E74C3C" stroke="#000" strokeWidth={4 * size}/>
        <circle cx={centerX} cy={centerY} r={6 * size} fill="#2C3E50" stroke="#000" strokeWidth={2 * size}/>
      </svg>
    </div>
  );
}

export function ThemeParkBalloons({ x, y }: { x: number; y: number }) {
  const colors = ['#FF6B9D', '#FFD93D', '#4ECDC4', '#9D4EDD', '#FF6B9D'];
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width="150" height="200" viewBox="0 0 150 200" style={{ display: 'block' }}>
        {colors.map((color, i) => {
          const bx = 20 + i * 25;
          const by = 40 + (i % 2) * 15;
          return (
            <g key={i} style={{ animation: `balloon-float ${3 + i * 0.3}s ease-in-out infinite` }}>
              {/* Balloon */}
              <ellipse cx={bx} cy={by} rx="15" ry="20" fill={color} stroke="#000" strokeWidth="3"/>
              {/* Highlight */}
              <ellipse cx={bx - 5} cy={by - 8} rx="5" ry="7" fill="#FFF" opacity="0.6"/>
              {/* String */}
              <path d={`M ${bx} ${by + 20} Q ${bx - 3} ${by + 100} ${bx + 2} ${by + 160}`} stroke="#000" strokeWidth="2" fill="none"/>
              {/* Knot */}
              <circle cx={bx} cy={by + 20} r="2" fill="#000"/>
            </g>
          );
        })}
        {/* Hand holding balloons */}
        <ellipse cx="75" cy="185" rx="12" ry="8" fill="#FFDAB9" stroke="#000" strokeWidth="2.5"/>
      </svg>
    </div>
  );
}

// Theme Park Snack Cart
export function SnackCart({ x, y, type = 'popcorn' }: { x: number; y: number; type?: 'popcorn' | 'icecream' | 'churro' }) {
  const colors = {
    popcorn: { main: '#E74C3C', secondary: '#C0392B', item: '#FFD93D' },
    icecream: { main: '#4ECDC4', secondary: '#3AAFA9', item: '#FF6B9D' },
    churro: { main: '#FFD93D', secondary: '#FFC107', item: '#D2691E' }
  };
  const color = colors[type];
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width="120" height="140" viewBox="0 0 120 140">
        {/* Cart wheels */}
        <circle cx="35" cy="125" r="12" fill="#2C3E50" stroke="#000" strokeWidth="3"/>
        <circle cx="35" cy="125" r="6" fill="#95A5A6" stroke="#000" strokeWidth="2"/>
        <circle cx="85" cy="125" r="12" fill="#2C3E50" stroke="#000" strokeWidth="3"/>
        <circle cx="85" cy="125" r="6" fill="#95A5A6" stroke="#000" strokeWidth="2"/>
        
        {/* Cart base */}
        <rect x="20" y="70" width="80" height="50" fill={color.main} stroke="#000" strokeWidth="4" rx="5"/>
        <rect x="25" y="75" width="70" height="40" fill={color.secondary} stroke="#000" strokeWidth="3" rx="3"/>
        
        {/* Awning/umbrella */}
        <path d="M 10 70 Q 60 50 110 70 L 100 75 Q 60 58 20 75 Z" fill="#FFF" stroke="#000" strokeWidth="4"/>
        <path d="M 12 70 L 20 75" stroke={color.main} strokeWidth="3"/>
        <path d="M 35 65 L 40 73" stroke={color.main} strokeWidth="3"/>
        <path d="M 60 58 L 60 68" stroke={color.main} strokeWidth="3"/>
        <path d="M 85 65 L 80 73" stroke={color.main} strokeWidth="3"/>
        <path d="M 108 70 L 100 75" stroke={color.main} strokeWidth="3"/>
        
        {/* Items display */}
        {type === 'popcorn' && (
          <g>
            <path d="M 45 85 L 50 110 L 70 110 L 75 85 Z" fill="#E74C3C" stroke="#000" strokeWidth="3"/>
            <ellipse cx="60" cy="85" rx="18" ry="12" fill="#FFD93D" stroke="#000" strokeWidth="3"/>
            {/* Popcorn kernels */}
            <circle cx="55" cy="80" r="4" fill="#FFF" stroke="#000" strokeWidth="1.5"/>
            <circle cx="63" cy="82" r="4.5" fill="#FFF" stroke="#000" strokeWidth="1.5"/>
            <circle cx="60" cy="77" r="3.5" fill="#FFF" stroke="#000" strokeWidth="1.5"/>
          </g>
        )}
        
        {type === 'icecream' && (
          <g>
            <path d="M 50 110 L 55 95 L 65 95 L 70 110 Z" fill="#D2691E" stroke="#000" strokeWidth="3"/>
            <ellipse cx="60" cy="95" rx="12" ry="15" fill="#FF6B9D" stroke="#000" strokeWidth="3"/>
            <ellipse cx="60" cy="80" rx="10" ry="12" fill="#4ECDC4" stroke="#000" strokeWidth="3"/>
            <ellipse cx="60" cy="68" rx="8" ry="10" fill="#FFD93D" stroke="#000" strokeWidth="3"/>
          </g>
        )}
        
        {type === 'churro' && (
          <g>
            <rect x="50" y="85" width="8" height="30" fill="#D2691E" stroke="#000" strokeWidth="2" rx="3"/>
            <rect x="62" y="85" width="8" height="30" fill="#D2691E" stroke="#000" strokeWidth="2" rx="3"/>
            {/* Sugar texture */}
            <circle cx="54" cy="90" r="1" fill="#FFD93D"/>
            <circle cx="66" cy="93" r="1" fill="#FFD93D"/>
            <circle cx="54" cy="100" r="1" fill="#FFD93D"/>
          </g>
        )}
        
        {/* Sign */}
        <rect x="35" y="30" width="50" height="20" fill="#FFF" stroke="#000" strokeWidth="3" rx="5"/>
        <text x="60" y="44" textAnchor="middle" fontSize="11" fill="#000">{type.toUpperCase()}</text>
      </svg>
    </div>
  );
}

// Theme Park Character - Parody Disney character walking
export function ThemeParkCharacter({ startX, y, duration = 25, delay = 0, type = 'mouse' }: { startX: number; y: number; duration?: number; delay?: number; type?: 'mouse' | 'princess' | 'duck' }) {
  return (
    <div
      className="absolute"
      style={{
        left: `${startX}px`,
        top: `${y}px`,
        animation: `fly-across ${duration}s linear infinite ${delay}s`,
      }}
    >
      <svg width="80" height="100" viewBox="0 0 80 100">
        {type === 'mouse' && (
          <g>
            {/* Ears */}
            <circle cx="25" cy="35" r="15" fill="#000" stroke="#000" strokeWidth="3"/>
            <circle cx="55" cy="35" r="15" fill="#000" stroke="#000" strokeWidth="3"/>
            
            {/* Head */}
            <circle cx="40" cy="50" r="20" fill="#000" stroke="#000" strokeWidth="3"/>
            <circle cx="40" cy="53" r="16" fill="#FFDAB9" stroke="#000" strokeWidth="2"/>
            
            {/* Eyes */}
            <ellipse cx="35" cy="50" rx="4" ry="6" fill="#FFF" stroke="#000" strokeWidth="2"/>
            <ellipse cx="45" cy="50" rx="4" ry="6" fill="#FFF" stroke="#000" strokeWidth="2"/>
            <circle cx="35" cy="52" r="2" fill="#000"/>
            <circle cx="45" cy="52" r="2" fill="#000"/>
            
            {/* Nose */}
            <ellipse cx="40" cy="58" rx="3" ry="2" fill="#000"/>
            
            {/* Smile */}
            <path d="M 35 60 Q 40 63 45 60" stroke="#000" strokeWidth="2" fill="none"/>
            
            {/* Body - red outfit */}
            <rect x="30" y="68" width="20" height="18" fill="#E74C3C" stroke="#000" strokeWidth="3" rx="3"/>
            <circle cx="33" cy="75" r="2.5" fill="#FFD93D" stroke="#000" strokeWidth="1.5"/>
            <circle cx="47" cy="75" r="2.5" fill="#FFD93D" stroke="#000" strokeWidth="1.5"/>
            
            {/* Legs - walking animation */}
            <g style={{ animation: 'walk-legs 0.6s ease-in-out infinite' }}>
              <rect x="32" y="86" width="6" height="12" fill="#000" stroke="#000" strokeWidth="2" rx="2"/>
              <ellipse cx="35" cy="98" rx="5" ry="3" fill="#FFD93D" stroke="#000" strokeWidth="2"/>
            </g>
            <g style={{ animation: 'walk-legs 0.6s ease-in-out infinite 0.3s' }}>
              <rect x="42" y="86" width="6" height="12" fill="#000" stroke="#000" strokeWidth="2" rx="2"/>
              <ellipse cx="45" cy="98" rx="5" ry="3" fill="#FFD93D" stroke="#000" strokeWidth="2"/>
            </g>
          </g>
        )}
        
        {type === 'princess' && (
          <g>
            {/* Crown */}
            <path d="M 28 32 L 32 25 L 36 32 L 40 23 L 44 32 L 48 25 L 52 32 Z" fill="#FFD93D" stroke="#000" strokeWidth="2"/>
            <circle cx="40" cy="27" r="2.5" fill="#FF6B9D"/>
            
            {/* Head */}
            <circle cx="40" cy="45" r="16" fill="#FFDAB9" stroke="#000" strokeWidth="3"/>
            
            {/* Hair */}
            <path d="M 25 40 Q 25 30 35 30 Q 40 28 45 30 Q 55 30 55 40" fill="#FFD93D" stroke="#000" strokeWidth="2"/>
            
            {/* Eyes */}
            <circle cx="35" cy="44" r="2.5" fill="#000"/>
            <circle cx="45" cy="44" r="2.5" fill="#000"/>
            <path d="M 33 40 Q 35 38 37 40" stroke="#000" strokeWidth="1.5" fill="none"/>
            <path d="M 43 40 Q 45 38 47 40" stroke="#000" strokeWidth="1.5" fill="none"/>
            
            {/* Smile */}
            <path d="M 35 50 Q 40 53 45 50" stroke="#000" strokeWidth="2" fill="none"/>
            
            {/* Dress */}
            <path d="M 30 60 L 25 90 L 55 90 L 50 60 Z" fill="#FF6B9D" stroke="#000" strokeWidth="3"/>
            <path d="M 30 60 Q 40 62 50 60" fill="#9D4EDD" stroke="#000" strokeWidth="2"/>
            
            {/* Arms waving */}
            <g style={{ animation: 'wave-arm 1.5s ease-in-out infinite' }}>
              <ellipse cx="23" cy="68" rx="4" ry="8" fill="#FFDAB9" stroke="#000" strokeWidth="2"/>
            </g>
            <ellipse cx="57" cy="68" rx="4" ry="8" fill="#FFDAB9" stroke="#000" strokeWidth="2"/>
          </g>
        )}
        
        {type === 'duck' && (
          <g>
            {/* Sailor hat */}
            <ellipse cx="40" cy="30" rx="12" ry="4" fill="#FFF" stroke="#000" strokeWidth="2"/>
            <rect x="32" y="22" width="16" height="8" fill="#FFF" stroke="#000" strokeWidth="2" rx="2"/>
            <rect x="34" y="25" width="12" height="4" fill="#4169E1" stroke="#000" strokeWidth="1.5"/>
            
            {/* Head */}
            <circle cx="40" cy="45" r="15" fill="#FFF" stroke="#000" strokeWidth="3"/>
            
            {/* Eyes - angry */}
            <circle cx="35" cy="43" r="3" fill="#000"/>
            <circle cx="45" cy="43" r="3" fill="#000"/>
            <line x1="32" y1="40" x2="36" y2="42" stroke="#000" strokeWidth="2"/>
            <line x1="44" y1="42" x2="48" y2="40" stroke="#000" strokeWidth="2"/>
            
            {/* Beak */}
            <ellipse cx="40" cy="50" rx="6" ry="4" fill="#FFD93D" stroke="#000" strokeWidth="2"/>
            <line x1="40" y1="50" x2="40" y2="54" stroke="#000" strokeWidth="1.5"/>
            
            {/* Bow tie */}
            <path d="M 30 60 L 35 63 L 30 66 M 50 60 L 45 63 L 50 66" fill="#E74C3C" stroke="#000" strokeWidth="2"/>
            <circle cx="40" cy="63" r="3" fill="#E74C3C" stroke="#000" strokeWidth="2"/>
            
            {/* Body - sailor suit */}
            <rect x="30" y="66" width="20" height="20" fill="#4169E1" stroke="#000" strokeWidth="3" rx="3"/>
            
            {/* Feet - walking */}
            <g style={{ animation: 'walk-legs 0.6s ease-in-out infinite' }}>
              <ellipse cx="35" cy="90" rx="6" ry="4" fill="#FFD93D" stroke="#000" strokeWidth="2"/>
            </g>
            <g style={{ animation: 'walk-legs 0.6s ease-in-out infinite 0.3s' }}>
              <ellipse cx="45" cy="90" rx="6" ry="4" fill="#FFD93D" stroke="#000" strokeWidth="2"/>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}

// Theme Park Teacup Ride
export function TeacupRide({ x, y }: { x: number; y: number }) {
  const cups = [
    { cx: 60, cy: 80, color: '#FF6B9D', rotation: '0s' },
    { cx: 120, cy: 80, color: '#4ECDC4', rotation: '0.5s' },
    { cx: 90, cy: 120, color: '#FFD93D', rotation: '0.25s' },
  ];
  
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width="180" height="180" viewBox="0 0 180 180">
        {/* Platform */}
        <ellipse cx="90" cy="140" rx="85" ry="25" fill="#9D4EDD" stroke="#000" strokeWidth="4"/>
        <ellipse cx="90" cy="137" rx="75" ry="20" fill="#B794F6" stroke="#000" strokeWidth="3"/>
        
        {/* Center pole */}
        <rect x="85" y="60" width="10" height="80" fill="#2C3E50" stroke="#000" strokeWidth="3" rx="3"/>
        <circle cx="90" cy="60" r="12" fill="#FFD93D" stroke="#000" strokeWidth="3"/>
        
        {/* Rotating teacups */}
        {cups.map((cup, i) => (
          <g key={i} style={{ animation: `teacup-spin 4s linear infinite ${cup.rotation}`, transformOrigin: '90px 100px' }}>
            {/* Cup body */}
            <ellipse cx={cup.cx} cy={cup.cy + 15} rx="22" ry="8" fill={cup.color} stroke="#000" strokeWidth="3" opacity="0.3"/>
            <path 
              d={`M ${cup.cx - 20} ${cup.cy} Q ${cup.cx - 22} ${cup.cy + 18} ${cup.cx - 15} ${cup.cy + 20} L ${cup.cx + 15} ${cup.cy + 20} Q ${cup.cx + 22} ${cup.cy + 18} ${cup.cx + 20} ${cup.cy} Z`}
              fill={cup.color}
              stroke="#000"
              strokeWidth="3"
            />
            {/* Cup rim */}
            <ellipse cx={cup.cx} cy={cup.cy} rx="20" ry="6" fill={cup.color} stroke="#000" strokeWidth="3"/>
            {/* Handle */}
            <path d={`M ${cup.cx + 18} ${cup.cy + 5} Q ${cup.cx + 28} ${cup.cy + 8} ${cup.cx + 18} ${cup.cy + 15}`} fill="none" stroke="#000" strokeWidth="3"/>
            {/* Decoration */}
            <circle cx={cup.cx} cy={cup.cy + 10} r="3" fill="#FFF" stroke="#000" strokeWidth="1.5"/>
          </g>
        ))}
      </svg>
    </div>
  );
}

// Theme Park Visitor/Person
export function ThemeParkVisitor({ x, y, color = '#4ECDC4' }: { x: number; y: number; color?: string }) {
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width="50" height="80" viewBox="0 0 50 80">
        {/* Head */}
        <circle cx="25" cy="20" r="12" fill="#FFDAB9" stroke="#000" strokeWidth="2.5"/>
        
        {/* Eyes */}
        <circle cx="22" cy="19" r="2" fill="#000"/>
        <circle cx="28" cy="19" r="2" fill="#000"/>
        
        {/* Smile */}
        <path d="M 20 23 Q 25 26 30 23" stroke="#000" strokeWidth="2" fill="none"/>
        
        {/* Body */}
        <rect x="15" y="30" width="20" height="25" fill={color} stroke="#000" strokeWidth="2.5" rx="4"/>
        
        {/* Arms - one holding balloon */}
        <rect x="10" y="35" width="5" height="15" fill="#FFDAB9" stroke="#000" strokeWidth="2" rx="2"/>
        <rect x="35" y="35" width="5" height="15" fill="#FFDAB9" stroke="#000" strokeWidth="2" rx="2"/>
        
        {/* Balloon */}
        <line x1="12" y1="35" x2="8" y2="10" stroke="#000" strokeWidth="1.5"/>
        <ellipse cx="8" cy="5" rx="6" ry="8" fill="#FF6B9D" stroke="#000" strokeWidth="2"/>
        <ellipse cx="6" cy="3" rx="2" ry="3" fill="#FFF" opacity="0.7"/>
        
        {/* Legs */}
        <rect x="18" y="55" width="6" height="20" fill="#2C3E50" stroke="#000" strokeWidth="2" rx="2"/>
        <rect x="26" y="55" width="6" height="20" fill="#2C3E50" stroke="#000" strokeWidth="2" rx="2"/>
        
        {/* Shoes */}
        <ellipse cx="21" cy="75" rx="5" ry="3" fill="#000" stroke="#000" strokeWidth="2"/>
        <ellipse cx="29" cy="75" rx="5" ry="3" fill="#000" stroke="#000" strokeWidth="2"/>
      </svg>
    </div>
  );
}

// Theme Park Gift Shop
export function GiftShop({ x, y }: { x: number; y: number }) {
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <svg width="200" height="220" viewBox="0 0 200 220">
        {/* Building */}
        <rect x="20" y="80" width="160" height="140" fill="#FFB3D9" stroke="#000" strokeWidth="5"/>
        
        {/* Roof */}
        <path d="M 10 80 L 100 30 L 190 80 Z" fill="#E74C3C" stroke="#000" strokeWidth="5"/>
        <rect x="85" y="30" width="30" height="15" fill="#2C3E50" stroke="#000" strokeWidth="3"/>
        
        {/* Awning */}
        <path d="M 20 120 Q 100 110 180 120" fill="#FF6B9D" stroke="#000" strokeWidth="4"/>
        <path d="M 20 120 L 20 125 Q 100 115 180 125 L 180 120" fill="#FFD93D" stroke="#000" strokeWidth="3"/>
        
        {/* Windows */}
        <rect x="40" y="90" width="40" height="50" fill="#87CEEB" stroke="#000" strokeWidth="4" rx="3"/>
        <rect x="120" y="90" width="40" height="50" fill="#87CEEB" stroke="#000" strokeWidth="4" rx="3"/>
        <line x1="60" y1="90" x2="60" y2="140" stroke="#000" strokeWidth="3"/>
        <line x1="40" y1="115" x2="80" y2="115" stroke="#000" strokeWidth="3"/>
        <line x1="140" y1="90" x2="140" y2="140" stroke="#000" strokeWidth="3"/>
        <line x1="120" y1="115" x2="160" y2="115" stroke="#000" strokeWidth="3"/>
        
        {/* Door */}
        <rect x="80" y="160" width="40" height="60" fill="#8B4513" stroke="#000" strokeWidth="4" rx="5"/>
        <circle cx="110" cy="190" r="3" fill="#FFD93D" stroke="#000" strokeWidth="2"/>
        
        {/* Sign */}
        <rect x="50" y="45" width="100" height="25" fill="#FFF" stroke="#000" strokeWidth="4" rx="5"/>
        <text x="100" y="62" textAnchor="middle" fontSize="16" fill="#000">GIFT SHOP</text>
        
        {/* Decorative elements */}
        <circle cx="35" cy="95" r="8" fill="#FFD93D" stroke="#000" strokeWidth="2"/>
        <circle cx="165" cy="95" r="8" fill="#4ECDC4" stroke="#000" strokeWidth="2"/>
      </svg>
    </div>
  );
}

// BMW Z4 Convertible for Abogado - Office level only
export function Z4Convertible({ x, y, facing = 'right' }: { x: number; y: number; facing?: 'left' | 'right' }) {
  const scale = 1.8;
  return (
    <div 
      className="absolute" 
      style={{ 
        left: x, 
        top: y,
        transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
      }}
    >
      <svg width={140 * scale} height={80 * scale} viewBox="0 0 140 80">
        {/* Car shadow */}
        <ellipse cx="70" cy="75" rx="55" ry="8" fill="#000" opacity="0.3"/>
        
        {/* Wheels */}
        <g>
          {/* Front wheel */}
          <circle cx="100" cy="65" r="12" fill="#2C3E50" stroke="#000" strokeWidth="3"/>
          <circle cx="100" cy="65" r="8" fill="#555" stroke="#000" strokeWidth="2"/>
          <circle cx="100" cy="65" r="4" fill="#888"/>
          
          {/* Rear wheel */}
          <circle cx="35" cy="65" r="12" fill="#2C3E50" stroke="#000" strokeWidth="3"/>
          <circle cx="35" cy="65" r="8" fill="#555" stroke="#000" strokeWidth="2"/>
          <circle cx="35" cy="65" r="4" fill="#888"/>
        </g>
        
        {/* Car body - sleek Z4 convertible shape */}
        <g>
          {/* Main body - lower section */}
          <path 
            d="M 25 60 L 20 50 L 25 45 L 115 45 L 120 50 L 115 60 Z" 
            fill="#000" 
            stroke="#000" 
            strokeWidth="4"
          />
          
          {/* Body highlights */}
          <path 
            d="M 27 58 L 23 50 L 27 47 L 113 47 L 117 50 L 113 58 Z" 
            fill="#1A1A1A" 
            stroke="#000" 
            strokeWidth="2"
          />
          
          {/* Windshield/cabin area */}
          <path 
            d="M 50 45 L 45 35 L 50 30 L 90 30 L 95 35 L 90 45 Z" 
            fill="#87CEEB" 
            opacity="0.4"
            stroke="#000" 
            strokeWidth="3"
          />
          
          {/* Windshield frame */}
          <path 
            d="M 50 45 L 45 35 L 50 30 L 90 30 L 95 35 L 90 45" 
            fill="none"
            stroke="#000" 
            strokeWidth="3"
          />
          
          {/* Hood/front section */}
          <path 
            d="M 90 45 L 95 40 L 120 40 L 122 45 L 120 50 L 115 45 Z" 
            fill="#0A0A0A" 
            stroke="#000" 
            strokeWidth="3"
          />
          
          {/* Trunk/rear section */}
          <path 
            d="M 50 45 L 45 40 L 20 40 L 18 45 L 20 50 L 25 45 Z" 
            fill="#0A0A0A" 
            stroke="#000" 
            strokeWidth="3"
          />
          
          {/* Headlights */}
          <ellipse cx="118" cy="44" rx="4" ry="3" fill="#FFD93D" stroke="#000" strokeWidth="2"/>
          <ellipse cx="118" cy="44" rx="2" ry="1.5" fill="#FFF" opacity="0.8"/>
          
          {/* Tail lights */}
          <ellipse cx="22" cy="44" rx="3" ry="2.5" fill="#E74C3C" stroke="#000" strokeWidth="2"/>
          
          {/* Door line detail */}
          <line x1="70" y1="45" x2="70" y2="60" stroke="#000" strokeWidth="2.5"/>
          
          {/* Side mirror */}
          <ellipse cx="95" cy="38" rx="5" ry="3" fill="#000" stroke="#000" strokeWidth="2"/>
          <ellipse cx="95" cy="38" rx="3" ry="2" fill="#2C3E50"/>
          
          {/* Convertible roof area - open top */}
          <path 
            d="M 48 30 Q 55 28 70 28 Q 85 28 92 30" 
            fill="none"
            stroke="#000" 
            strokeWidth="2"
            strokeLinecap="round"
          />
          
          {/* Sporty side vent */}
          <path d="M 105 52 L 110 50 M 105 55 L 110 53" stroke="#333" strokeWidth="1.5" strokeLinecap="round"/>
          
          {/* BMW kidney grille suggestion */}
          <g opacity="0.6">
            <ellipse cx="115" cy="48" rx="3" ry="4" fill="none" stroke="#444" strokeWidth="1.5"/>
            <ellipse cx="121" cy="48" rx="3" ry="4" fill="none" stroke="#444" strokeWidth="1.5"/>
          </g>
          
          {/* Shine/reflection on body */}
          <ellipse cx="75" cy="38" rx="15" ry="3" fill="#333" opacity="0.4"/>
          <ellipse cx="100" cy="52" rx="10" ry="2" fill="#444" opacity="0.3"/>
        </g>
        
        {/* Abogado driving - visible in convertible */}
        <g transform="translate(55, 20)">
          {/* Head/pit with simplified face */}
          <ellipse cx="15" cy="15" rx="12" ry="14" fill="#C17F4F" stroke="#000" strokeWidth="2"/>
          <ellipse cx="15" cy="15" rx="9" ry="11" fill="#D4936A"/>
          
          {/* Lawyer hair on head */}
          <path 
            d="M 6 12 Q 5 8 7 6 Q 10 4 15 4 Q 20 4 23 6 Q 25 8 24 12" 
            fill="#1A1A1A" 
            stroke="#000" 
            strokeWidth="2"
          />
          
          {/* Superman curl */}
          <path 
            d="M 12 14 Q 10 12 8 11 Q 7 11 6 13" 
            fill="#1A1A1A" 
            stroke="#000" 
            strokeWidth="2"
          />
          
          {/* Glasses */}
          <g transform="translate(6, 13)">
            <circle cx="4" cy="0" r="4" fill="none" stroke="#000" strokeWidth="1.5"/>
            <line x1="8" y1="0" x2="11" y2="0" stroke="#000" strokeWidth="1.5"/>
            <circle cx="15" cy="0" r="4" fill="none" stroke="#000" strokeWidth="1.5"/>
          </g>
          
          {/* Steering wheel hands */}
          <ellipse cx="15" cy="25" rx="8" ry="3" fill="none" stroke="#000" strokeWidth="2"/>
          <ellipse cx="10" cy="25" rx="3" ry="4" fill="#5A8C3A" stroke="#000" strokeWidth="1.5"/>
          <ellipse cx="20" cy="25" rx="3" ry="4" fill="#5A8C3A" stroke="#000" strokeWidth="1.5"/>
        </g>
      </svg>
    </div>
  );
}

// Sailboat Component - Small boats for beach scenes
export function Sailboat({ startX, y, duration = 30, delay = 0, withStuart = false, scale = 1.0 }: { startX: number; y: number; duration?: number; delay?: number; withStuart?: boolean; scale?: number }) {
  return (
    <div
      className="absolute"
      style={{
        left: `${startX}px`,
        top: `${y}px`,
        animation: `fly-across ${duration}s linear infinite ${delay}s`,
      }}
    >
      <svg width={120 * scale} height={140 * scale} viewBox="0 0 120 140">
        {/* Water ripples */}
        <ellipse cx="60" cy="125" rx="35" ry="8" fill="#B3E5FC" stroke="#000" strokeWidth="2" opacity="0.5">
          <animate attributeName="rx" values="35;42;35" dur="2s" repeatCount="indefinite"/>
        </ellipse>
        <ellipse cx="55" cy="128" rx="25" ry="6" fill="#E1F5FE" stroke="#000" strokeWidth="1.5" opacity="0.4">
          <animate attributeName="rx" values="25;30;25" dur="2.2s" repeatCount="indefinite" begin="0.3s"/>
        </ellipse>
        
        {/* Boat hull */}
        <path 
          d="M 30 100 Q 25 115 30 120 L 90 120 Q 95 115 90 100 Z"
          fill="#8B4513"
          stroke="#000"
          strokeWidth="3"
        />
        <path 
          d="M 32 105 L 88 105"
          stroke="#A0522D"
          strokeWidth="2"
        />
        
        {/* Mast */}
        <rect x="58" y="30" width="4" height="75" fill="#6D4C41" stroke="#000" strokeWidth="2.5"/>
        
        {/* Main sail */}
        <path 
          d="M 60 35 L 95 60 L 60 85 Z"
          fill="#FFF"
          stroke="#000"
          strokeWidth="3"
        >
          <animate attributeName="d" values="M 60 35 L 95 60 L 60 85 Z;M 60 35 L 98 60 L 60 85 Z;M 60 35 L 95 60 L 60 85 Z" dur="3s" repeatCount="indefinite"/>
        </path>
        {/* Sail stripes */}
        <path d="M 65 45 L 85 60 L 65 75" stroke="#E74C3C" strokeWidth="2.5" fill="none"/>
        <path d="M 70 50 L 80 60 L 70 70" stroke="#4ECDC4" strokeWidth="2.5" fill="none"/>
        
        {withStuart && (
          <g>
            {/* Stuart the Sailor */}
            <circle cx="45" cy="95" r="12" fill="#FFDAB9" stroke="#000" strokeWidth="2.5"/>
            
            {/* Sailor hat */}
            <ellipse cx="45" cy="86" rx="10" ry="3" fill="#FFF" stroke="#000" strokeWidth="2"/>
            <rect x="39" y="79" width="12" height="7" fill="#FFF" stroke="#000" strokeWidth="2" rx="1"/>
            <rect x="40" y="82" width="10" height="3" fill="#4169E1" stroke="#000" strokeWidth="1.5"/>
            
            {/* Angry eyes */}
            <line x1="41" y1="92" x2="44" y2="95" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
            <line x1="49" y1="92" x2="46" y2="95" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
            
            {/* Angry mouth */}
            <path d="M 41 100 Q 45 97 49 100" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round"/>
            
            {/* Animated anger emotes */}
            <g style={{ animation: 'anger-pulse 1.5s ease-in-out infinite' }}>
              {/* Anger symbol - hash marks */}
              <g opacity="0.9">
                <line x1="28" y1="88" x2="32" y2="92" stroke="#E74C3C" strokeWidth="3" strokeLinecap="round"/>
                <line x1="32" y1="88" x2="28" y2="92" stroke="#E74C3C" strokeWidth="3" strokeLinecap="round"/>
              </g>
              <g opacity="0.85">
                <line x1="58" y1="88" x2="62" y2="92" stroke="#E74C3C" strokeWidth="3" strokeLinecap="round"/>
                <line x1="62" y1="88" x2="58" y2="92" stroke="#E74C3C" strokeWidth="3" strokeLinecap="round"/>
              </g>
            </g>
            
            {/* Fist shaking animation */}
            <g style={{ animation: 'fist-shake 0.8s ease-in-out infinite' }}>
              <circle cx="30" cy="105" r="5" fill="#FFDAB9" stroke="#000" strokeWidth="2"/>
            </g>
            
            {/* Body - striped sailor shirt */}
            <rect x="39" y="103" width="12" height="12" fill="#FFF" stroke="#000" strokeWidth="2" rx="2"/>
            <line x1="39" y1="107" x2="51" y2="107" stroke="#4169E1" strokeWidth="2"/>
            <line x1="39" y1="111" x2="51" y2="111" stroke="#4169E1" strokeWidth="2"/>
          </g>
        )}
        
        {!withStuart && (
          <g>
            {/* Simple sailor silhouette */}
            <circle cx="48" cy="98" r="8" fill="#4169E1" stroke="#000" strokeWidth="2"/>
            <rect x="43" y="104" width="10" height="10" fill="#4169E1" stroke="#000" strokeWidth="2" rx="2"/>
          </g>
        )}
        
        {/* Flag on top */}
        <path d="M 60 30 L 75 35 L 60 40 Z" fill="#E74C3C" stroke="#000" strokeWidth="2">
          <animate attributeName="d" values="M 60 30 L 75 35 L 60 40 Z;M 60 30 L 78 35 L 60 40 Z;M 60 30 L 75 35 L 60 40 Z" dur="1.5s" repeatCount="indefinite"/>
        </path>
      </svg>
    </div>
  );
}
