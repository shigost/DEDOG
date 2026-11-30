interface BarrierProps {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function Barrier({ x, y, width, height }: BarrierProps) {
  return (
    <div
      className="absolute"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
        animation: 'bounce-in 0.3s ease-out'
      }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Main barrier box */}
        <rect 
          x="2" 
          y="2" 
          width={width - 4} 
          height={height - 4} 
          fill="#8B4513" 
          stroke="#000" 
          strokeWidth="4"
          rx="4"
        />
        
        {/* Wood planks */}
        {Array.from({ length: Math.floor(height / 15) }).map((_, i) => (
          <g key={i}>
            <rect 
              x="6" 
              y={6 + i * 15} 
              width={width - 12} 
              height="12" 
              fill="#A0522D" 
              stroke="#000" 
              strokeWidth="2"
              rx="2"
            />
            {/* Wood grain lines */}
            <line 
              x1="10" 
              y1={12 + i * 15} 
              x2={width - 10} 
              y2={12 + i * 15} 
              stroke="#654321" 
              strokeWidth="1"
              opacity="0.5"
            />
          </g>
        ))}
        
        {/* Nails/bolts */}
        <circle cx="10" cy="10" r="3" fill="#4A4A4A" stroke="#000" strokeWidth="1.5"/>
        <circle cx={width - 10} cy="10" r="3" fill="#4A4A4A" stroke="#000" strokeWidth="1.5"/>
        <circle cx="10" cy={height - 10} r="3" fill="#4A4A4A" stroke="#000" strokeWidth="1.5"/>
        <circle cx={width - 10} cy={height - 10} r="3" fill="#4A4A4A" stroke="#000" strokeWidth="1.5"/>
      </svg>
    </div>
  );
}
