interface EnhancedHUDProps {
  timer: number;
  barriersLeft: number;
  maxBarriers: number;
  laptopCooldown: number;
  maxCooldown: number;
  wagAttacks: number;
  combo: number;
  level?: number;
  characterName: string;
}

export function EnhancedHUD({
  timer,
  barriersLeft,
  maxBarriers,
  laptopCooldown,
  maxCooldown,
  wagAttacks,
  combo,
  level,
  characterName,
}: EnhancedHUDProps) {
  const laptopPercent = ((maxCooldown - laptopCooldown) / maxCooldown) * 100;
  
  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-40 flex flex-col items-center gap-3 pointer-events-none">
      {/* Level Badge */}
      {level !== undefined && (
        <div className="bg-gradient-to-br from-purple-400 to-purple-600 border-6 border-black rounded-full px-6 py-2 shadow-lg">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎯</span>
            <div>
              <div className="text-white text-xs" style={{ fontFamily: 'Impact, sans-serif' }}>
                LEVEL
              </div>
              <div className="text-white text-2xl -mt-1" style={{ fontFamily: 'Impact, sans-serif' }}>
                {level}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main HUD Container */}
      <div className="bg-gradient-to-br from-yellow-300 to-yellow-400 border-6 border-black rounded-3xl p-4 shadow-2xl"
        style={{ minWidth: '600px' }}>
        <div className="grid grid-cols-3 gap-4">
          {/* Timer */}
          <div className="bg-white border-4 border-black rounded-2xl p-3 text-center">
            <div className="text-4xl mb-1">⏱️</div>
            <div 
              className={`text-4xl ${timer <= 5 ? 'text-red-600 animate-pulse' : 'text-green-600'}`}
              style={{ fontFamily: 'Impact, sans-serif' }}
            >
              {timer}s
            </div>
            <div className="text-xs text-gray-600">TIME LEFT</div>
          </div>

          {/* Barriers */}
          <div className="bg-white border-4 border-black rounded-2xl p-3">
            <div className="text-3xl mb-1 text-center">🧱</div>
            <div className="flex gap-1 justify-center mb-1">
              {Array.from({ length: maxBarriers }).map((_, i) => (
                <div
                  key={i}
                  className={`w-6 h-6 border-3 border-black rounded ${
                    i < barriersLeft 
                      ? 'bg-gradient-to-br from-blue-400 to-blue-600' 
                      : 'bg-gray-300'
                  }`}
                  style={{
                    animation: i < barriersLeft ? 'pop 0.3s ease-out' : undefined
                  }}
                ></div>
              ))}
            </div>
            <div className="text-xs text-gray-600 text-center">
              {barriersLeft} / {maxBarriers}
            </div>
          </div>

          {/* Laptop Cooldown */}
          <div className="bg-white border-4 border-black rounded-2xl p-3 text-center">
            <div className="text-3xl mb-1">💻</div>
            <div className="relative w-full h-8 bg-gray-300 border-3 border-black rounded-full overflow-hidden mb-1">
              <div 
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-400 to-cyan-600 transition-all duration-300"
                style={{ width: `${laptopPercent}%` }}
              >
                {laptopPercent === 100 && (
                  <div className="absolute inset-0 flex items-center justify-center text-white text-xs"
                    style={{ fontFamily: 'Impact, sans-serif', animation: 'pulse 1s ease-in-out infinite' }}>
                    READY!
                  </div>
                )}
              </div>
            </div>
            <div className="text-xs text-gray-600">
              {laptopCooldown > 0 ? `${laptopCooldown}s` : 'READY'}
            </div>
          </div>
        </div>

        {/* Bottom Stats Row */}
        <div className="flex justify-between items-center mt-3 gap-3">
          {/* Character Name */}
          <div className="bg-gradient-to-br from-pink-400 to-pink-500 border-4 border-black rounded-xl px-4 py-2">
            <div className="text-white text-lg" style={{ fontFamily: 'Impact, sans-serif' }}>
              {characterName}
            </div>
          </div>

          {/* Wag Attacks */}
          <div className="bg-gradient-to-br from-red-400 to-red-500 border-4 border-black rounded-xl px-4 py-2 flex items-center gap-2">
            <span className="text-2xl">💥</span>
            <div>
              <div className="text-white text-xs" style={{ fontFamily: 'Impact, sans-serif' }}>
                WAG ATTACKS
              </div>
              <div className="text-white text-xl -mt-1" style={{ fontFamily: 'Impact, sans-serif' }}>
                {wagAttacks}
              </div>
            </div>
          </div>

          {/* Combo */}
          {combo > 0 && (
            <div 
              className="bg-gradient-to-br from-orange-400 to-orange-600 border-4 border-black rounded-xl px-4 py-2"
              style={{ animation: 'wiggle 0.3s ease-in-out infinite' }}
            >
              <div className="text-white text-center">
                <div className="text-2xl" style={{ fontFamily: 'Impact, sans-serif' }}>
                  {combo}x
                </div>
                <div className="text-xs">COMBO!</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Key Hints */}
      <div className="flex gap-2 mt-2">
        <div className="bg-black/80 border-3 border-white rounded-lg px-3 py-1 text-white text-xs"
          style={{ fontFamily: 'Impact, sans-serif' }}>
          <kbd className="bg-white text-black px-2 py-1 rounded">B</kbd> BUILD
        </div>
        <div className="bg-black/80 border-3 border-white rounded-lg px-3 py-1 text-white text-xs"
          style={{ fontFamily: 'Impact, sans-serif' }}>
          <kbd className="bg-white text-black px-2 py-1 rounded">L</kbd> LAPTOP
        </div>
        <div className="bg-black/80 border-3 border-white rounded-lg px-3 py-1 text-white text-xs"
          style={{ fontFamily: 'Impact, sans-serif' }}>
          <kbd className="bg-white text-black px-2 py-1 rounded">SPACE</kbd> JUMP
        </div>
      </div>
    </div>
  );
}
