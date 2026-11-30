interface ActionTextProps {
  x: number;
  y: number;
  text: string;
  type: 'pow' | 'woof' | 'bark' | 'escape' | 'build' | 'safe';
  onComplete: () => void;
}

export function ActionText({ x, y, text, type, onComplete }: ActionTextProps) {
  const colors = {
    pow: { bg: '#FF6B6B', border: '#C92A2A', text: '#FFF' },
    woof: { bg: '#FFD93D', border: '#F59E0B', text: '#000' },
    bark: { bg: '#FF1493', border: '#C71585', text: '#FFF' },
    escape: { bg: '#4ADE80', border: '#16A34A', text: '#000' },
    build: { bg: '#38BDF8', border: '#0284C7', text: '#FFF' },
    safe: { bg: '#A78BFA', border: '#7C3AED', text: '#FFF' },
  };

  const style = colors[type];

  return (
    <div
      className="absolute pointer-events-none z-50"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        animation: 'action-text 0.8s ease-out forwards',
      }}
      onAnimationEnd={onComplete}
    >
      <div 
        className="relative transform -rotate-12"
        style={{
          fontFamily: 'Impact, sans-serif',
          fontSize: '48px',
          textShadow: '4px 4px 0 #000',
        }}
      >
        {/* Comic book style background */}
        <div 
          className="absolute inset-0 border-6 border-black rounded-2xl transform scale-110"
          style={{
            backgroundColor: style.bg,
            transform: 'scale(1.1) rotate(3deg)',
          }}
        ></div>
        
        {/* Main text */}
        <div 
          className="relative px-6 py-3 border-6 border-black rounded-2xl"
          style={{
            backgroundColor: style.bg,
            color: style.text,
            borderColor: style.border,
            borderWidth: '6px',
            letterSpacing: '2px',
          }}
        >
          {text}
          
          {/* Speed lines */}
          <div className="absolute -right-8 top-1/2 -translate-y-1/2 flex flex-col gap-1">
            <div className="w-6 h-1 bg-black opacity-60"></div>
            <div className="w-8 h-1 bg-black opacity-60"></div>
            <div className="w-6 h-1 bg-black opacity-60"></div>
          </div>
        </div>
        
        {/* Star burst */}
        {(type === 'pow' || type === 'escape') && (
          <>
            <div 
              className="absolute -top-2 -left-2 w-8 h-8 text-yellow-300"
              style={{ fontSize: '32px' }}
            >
              ✦
            </div>
            <div 
              className="absolute -bottom-2 -right-2 w-8 h-8 text-yellow-300"
              style={{ fontSize: '32px' }}
            >
              ✦
            </div>
          </>
        )}
      </div>
    </div>
  );
}
