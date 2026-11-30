interface AdventureButtonProps {
  onClick: () => void;
  icon: string;
  title: string;
  subtitle: string;
  gradient: string;
  hoverGradient: string;
  disabled?: boolean;
  badge?: string | number;
}

export function AdventureButton({
  onClick,
  icon,
  title,
  subtitle,
  gradient,
  hoverGradient,
  disabled = false,
  badge,
}: AdventureButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="relative group w-full"
    >
      {/* Shadow */}
      <div className="absolute inset-0 bg-black rounded-2xl md:rounded-3xl transform translate-x-2 md:translate-x-3 translate-y-2 md:translate-y-3"></div>
      
      {/* Main Button */}
      <div 
        className={`relative bg-gradient-to-br ${gradient} hover:${hoverGradient} border-4 md:border-8 border-black rounded-2xl md:rounded-3xl p-4 md:p-8 transition-all duration-200 ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'group-hover:-translate-x-1 group-hover:-translate-y-1'
        }`}
        style={{ 
          boxShadow: '0 6px 0 rgba(0,0,0,0.3)',
        }}
      >
        {/* Badge */}
        {badge !== undefined && (
          <div 
            className="absolute -top-3 -right-3 md:-top-4 md:-right-4 bg-red-500 border-3 md:border-4 border-black rounded-full w-10 h-10 md:w-14 md:h-14 flex items-center justify-center"
            style={{ animation: 'bounce-in 0.5s ease-out' }}
          >
            <span className="text-white text-base md:text-xl" style={{ fontFamily: 'Impact, sans-serif' }}>
              {badge}
            </span>
          </div>
        )}

        <div className="flex flex-col items-center gap-2 md:gap-4">
          {/* Icon with Animation */}
          <div 
            className="text-5xl md:text-8xl"
            style={{ 
              animation: disabled ? undefined : 'float 3s ease-in-out infinite',
              filter: 'drop-shadow(3px 3px 0 rgba(0,0,0,0.3))'
            }}
          >
            {icon}
          </div>
          
          {/* Title */}
          <div className="text-center">
            <div 
              className="text-3xl md:text-5xl text-white mb-1 md:mb-2"
              style={{ 
                fontFamily: 'Impact, sans-serif',
                textShadow: '3px 3px 0 #000, -1.5px -1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px 1.5px 0 #000',
                letterSpacing: '1px'
              }}
            >
              {title}
            </div>
            <div 
              className="text-base md:text-xl text-white/90"
              style={{ 
                fontFamily: 'Impact, sans-serif',
                textShadow: '2px 2px 0 #000'
              }}
            >
              {subtitle}
            </div>
          </div>

          {/* Decorative Stars */}
          {!disabled && (
            <div className="flex gap-2 md:gap-3 mt-1 md:mt-2">
              <span className="text-xl md:text-3xl text-yellow-300" style={{ animation: 'twinkle 2s ease-in-out infinite' }}>✦</span>
              <span className="text-xl md:text-3xl text-yellow-300" style={{ animation: 'twinkle 2s ease-in-out infinite 0.3s' }}>✦</span>
              <span className="text-xl md:text-3xl text-yellow-300" style={{ animation: 'twinkle 2s ease-in-out infinite 0.6s' }}>✦</span>
            </div>
          )}
        </div>

        {/* Hover Effect Sparkles */}
        {!disabled && (
          <>
            <div 
              className="absolute top-4 right-4 text-2xl text-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ animation: 'twinkle 1s ease-in-out infinite' }}
            >
              ✨
            </div>
            <div 
              className="absolute bottom-4 left-4 text-2xl text-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ animation: 'twinkle 1s ease-in-out infinite 0.5s' }}
            >
              ✨
            </div>
          </>
        )}
      </div>
    </button>
  );
}

interface SmallButtonProps {
  onClick: () => void;
  icon: string;
  title: string;
  subtitle: string;
  gradient: string;
  hoverGradient: string;
}

export function SmallButton({
  onClick,
  icon,
  title,
  subtitle,
  gradient,
  hoverGradient,
}: SmallButtonProps) {
  return (
    <button
      onClick={onClick}
      className="relative group w-full"
    >
      <div className="absolute inset-0 bg-black rounded-xl md:rounded-2xl transform translate-x-1.5 md:translate-x-2 translate-y-1.5 md:translate-y-2"></div>
      <div 
        className={`relative bg-gradient-to-br ${gradient} hover:${hoverGradient} border-3 md:border-6 border-black rounded-xl md:rounded-2xl p-3 md:p-6 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1`}
      >
        <div className="text-3xl md:text-4xl mb-1 md:mb-2 text-center">{icon}</div>
        <div 
          className="text-lg md:text-2xl text-white text-center leading-tight"
          style={{ 
            fontFamily: 'Impact, sans-serif',
            textShadow: '2px 2px 0 #000'
          }}
        >
          {title}
        </div>
        <div className="text-xs md:text-sm text-white/80 text-center mt-0.5 md:mt-1">{subtitle}</div>
      </div>
    </button>
  );
}
