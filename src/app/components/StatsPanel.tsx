import { SaveData } from '../utils/saveSystem';

interface StatsPanelProps {
  saveData: SaveData;
  onClose: () => void;
}

export function StatsPanel({ saveData, onClose }: StatsPanelProps) {
  const survivalRate = saveData.levelsCompleted.length > 0 
    ? Math.round((saveData.levelsCompleted.length / saveData.currentLevel) * 100) 
    : 0;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div 
        className="bg-gradient-to-br from-purple-300 to-purple-400 border-8 border-black rounded-3xl max-w-2xl w-full shadow-2xl"
        style={{ animation: 'bounce-in 0.5s ease-out' }}
      >
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-5xl text-purple-900" style={{ fontFamily: 'Impact, sans-serif', textShadow: '3px 3px 0 #fff' }}>
              📊 YOUR STATS
            </h2>
            <button 
              onClick={onClose}
              className="text-purple-900 hover:text-purple-700 text-4xl leading-none px-3"
            >
              ×
            </button>
          </div>

          <div className="space-y-4">
            {/* Main Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border-6 border-black rounded-2xl p-6 text-center">
                <div className="text-5xl mb-2">🎯</div>
                <div className="text-4xl text-purple-900" style={{ fontFamily: 'Impact, sans-serif' }}>
                  {saveData.currentLevel}
                </div>
                <div className="text-lg text-gray-700">Current Level</div>
              </div>
              
              <div className="bg-white border-6 border-black rounded-2xl p-6 text-center">
                <div className="text-5xl mb-2">✅</div>
                <div className="text-4xl text-green-600" style={{ fontFamily: 'Impact, sans-serif' }}>
                  {saveData.levelsCompleted.length}
                </div>
                <div className="text-lg text-gray-700">Levels Beat</div>
              </div>
            </div>

            {/* Performance Stats */}
            <div className="bg-white border-6 border-black rounded-2xl p-6">
              <h3 className="text-2xl text-purple-900 mb-4 text-center" style={{ fontFamily: 'Impact, sans-serif' }}>
                PERFORMANCE
              </h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl mb-1">💥</div>
                  <div className="text-2xl" style={{ fontFamily: 'Impact, sans-serif' }}>
                    {saveData.totalWagAttacks}
                  </div>
                  <div className="text-sm text-gray-600">Wag Attacks</div>
                </div>
                <div>
                  <div className="text-3xl mb-1">🧱</div>
                  <div className="text-2xl" style={{ fontFamily: 'Impact, sans-serif' }}>
                    {saveData.totalBarriersBuilt}
                  </div>
                  <div className="text-sm text-gray-600">Barriers Built</div>
                </div>
                <div>
                  <div className="text-3xl mb-1">⏱️</div>
                  <div className="text-2xl" style={{ fontFamily: 'Impact, sans-serif' }}>
                    {saveData.bestSurvivalTime}s
                  </div>
                  <div className="text-sm text-gray-600">Best Time</div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="bg-white border-6 border-black rounded-2xl p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg" style={{ fontFamily: 'Impact, sans-serif' }}>
                  Success Rate
                </span>
                <span className="text-2xl text-purple-900" style={{ fontFamily: 'Impact, sans-serif' }}>
                  {survivalRate}%
                </span>
              </div>
              <div className="w-full bg-gray-300 border-4 border-black rounded-full h-8 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-end px-2 transition-all duration-1000"
                  style={{ width: `${survivalRate}%` }}
                >
                  {survivalRate > 20 && (
                    <span className="text-white text-sm" style={{ fontFamily: 'Impact, sans-serif' }}>
                      {survivalRate}%
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Achievements Preview */}
            <div className="bg-gradient-to-br from-yellow-200 to-yellow-300 border-6 border-black rounded-2xl p-6">
              <h3 className="text-2xl text-yellow-900 mb-4 text-center" style={{ fontFamily: 'Impact, sans-serif' }}>
                🏆 UNLOCKED ACHIEVEMENTS
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {saveData.levelsCompleted.length > 0 && (
                  <div className="bg-white border-3 border-black rounded-lg p-2 text-center">
                    <div className="text-2xl">⭐</div>
                    <div className="text-xs">First Win</div>
                  </div>
                )}
                {saveData.levelsCompleted.length >= 3 && (
                  <div className="bg-white border-3 border-black rounded-lg p-2 text-center">
                    <div className="text-2xl">🔥</div>
                    <div className="text-xs">On Fire</div>
                  </div>
                )}
                {saveData.totalBarriersBuilt >= 10 && (
                  <div className="bg-white border-3 border-black rounded-lg p-2 text-center">
                    <div className="text-2xl">🧱</div>
                    <div className="text-xs">Builder</div>
                  </div>
                )}
                {saveData.bestSurvivalTime >= 30 && (
                  <div className="bg-white border-3 border-black rounded-lg p-2 text-center">
                    <div className="text-2xl">⏰</div>
                    <div className="text-xs">Survivor</div>
                  </div>
                )}
                {saveData.totalWagAttacks < 5 && saveData.levelsCompleted.length > 0 && (
                  <div className="bg-white border-3 border-black rounded-lg p-2 text-center">
                    <div className="text-2xl">🛡️</div>
                    <div className="text-xs">Dodger</div>
                  </div>
                )}
                {saveData.currentLevel >= 5 && (
                  <div className="bg-white border-3 border-black rounded-lg p-2 text-center">
                    <div className="text-2xl">💪</div>
                    <div className="text-xs">Veteran</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <button 
              onClick={onClose}
              className="bg-gradient-to-br from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-10 py-3 rounded-2xl border-6 border-black text-xl transition-all hover:-translate-y-1 shadow-xl"
              style={{ fontFamily: 'Impact, sans-serif' }}
            >
              CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
