interface TutorialProps {
  onClose: () => void;
}

export function Tutorial({ onClose }: TutorialProps) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div 
        className="bg-gradient-to-br from-yellow-300 to-yellow-400 border-8 border-black rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        style={{ animation: 'bounce-in 0.5s ease-out' }}
      >
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-5xl text-purple-900" style={{ fontFamily: 'Impact, sans-serif', textShadow: '3px 3px 0 #fff' }}>
              📖 HOW TO PLAY
            </h2>
            <button 
              onClick={onClose}
              className="text-purple-900 hover:text-purple-700 text-4xl leading-none px-3"
            >
              ×
            </button>
          </div>

          <div className="space-y-6">
            {/* Adventure Mode */}
            <div className="bg-green-100 border-6 border-black rounded-2xl p-6">
              <h3 className="text-3xl text-green-900 mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
                🎮 ADVENTURE MODE
              </h3>
              <div className="space-y-4">
                <div className="bg-white border-4 border-black rounded-xl p-4">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">🥑</div>
                    <div className="flex-1">
                      <h4 className="text-xl mb-2" style={{ fontFamily: 'Impact, sans-serif' }}>Play as Abogado</h4>
                      <p className="text-gray-700 mb-2">Survive Violet Violator's relentless love for 30 seconds!</p>
                      <div className="space-y-1 text-sm">
                        <div><kbd className="bg-gray-800 text-white px-2 py-1 rounded">A/D</kbd> or <kbd className="bg-gray-800 text-white px-2 py-1 rounded">←/→</kbd> - Move</div>
                        <div><kbd className="bg-gray-800 text-white px-2 py-1 rounded">W</kbd> or <kbd className="bg-gray-800 text-white px-2 py-1 rounded">SPACE</kbd> - Jump</div>
                        <div><kbd className="bg-gray-800 text-white px-2 py-1 rounded">B</kbd> - Build Barrier (5 max)</div>
                        <div><kbd className="bg-gray-800 text-white px-2 py-1 rounded">L</kbd> - Use Laptop to Ignore (12s cooldown)</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-4 border-black rounded-xl p-4">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">🐕</div>
                    <div className="flex-1">
                      <h4 className="text-xl mb-2" style={{ fontFamily: 'Impact, sans-serif' }}>Violet Violator's Behavior</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-700">
                        <li>Chases Abogado relentlessly</li>
                        <li>Gets distracted sometimes (random!)</li>
                        <li>Speeds up when you're far away</li>
                        <li>Can jump over barriers!</li>
                        <li>Wag Attack when she gets close - causes screen shake!</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Versus Mode */}
            <div className="bg-pink-100 border-6 border-black rounded-2xl p-6">
              <h3 className="text-3xl text-pink-900 mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
                ⚔️ VERSUS MODE (2 Players)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border-4 border-black rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="text-3xl">🥑</div>
                    <div className="flex-1">
                      <h4 className="text-lg mb-2" style={{ fontFamily: 'Impact, sans-serif' }}>Player 1 - Abogado</h4>
                      <div className="space-y-1 text-sm">
                        <div><kbd className="bg-gray-800 text-white px-1 py-0.5 rounded text-xs">W/A/S/D</kbd> - Move & Jump</div>
                        <div><kbd className="bg-gray-800 text-white px-1 py-0.5 rounded text-xs">E</kbd> - Build Barrier</div>
                        <div><kbd className="bg-gray-800 text-white px-1 py-0.5 rounded text-xs">Q</kbd> - Use Laptop</div>
                      </div>
                      <p className="mt-2 text-xs text-gray-600">Goal: Survive 60 seconds!</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-4 border-black rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="text-3xl">🍌</div>
                    <div className="flex-1">
                      <h4 className="text-lg mb-2" style={{ fontFamily: 'Impact, sans-serif' }}>Player 2 - Alyssa</h4>
                      <div className="space-y-1 text-sm">
                        <div><kbd className="bg-gray-800 text-white px-1 py-0.5 rounded text-xs">Arrow Keys</kbd> - Move & Jump</div>
                        <div><kbd className="bg-gray-800 text-white px-1 py-0.5 rounded text-xs">↓</kbd> - Distract Abogado</div>
                      </div>
                      <p className="mt-2 text-xs text-gray-600">Goal: Help Violet Violator land 5 wag attacks!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pro Tips */}
            <div className="bg-purple-100 border-6 border-black rounded-2xl p-6">
              <h3 className="text-3xl text-purple-900 mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
                💡 PRO TIPS
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white border-3 border-black rounded-lg p-3 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-xl">🧱</span>
                    <div>
                      <strong>Strategic Barriers:</strong> Place them in Violet Violator's path, but remember she can jump over them!
                    </div>
                  </div>
                </div>
                <div className="bg-white border-3 border-black rounded-lg p-3 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-xl">💻</span>
                    <div>
                      <strong>Perfect Timing:</strong> Use laptop when Violet Violator is close for a "Close Call" achievement!
                    </div>
                  </div>
                </div>
                <div className="bg-white border-3 border-black rounded-lg p-3 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-xl">🔥</span>
                    <div>
                      <strong>Build Combos:</strong> Use tools quickly in succession to build combo multipliers!
                    </div>
                  </div>
                </div>
                <div className="bg-white border-3 border-black rounded-lg p-3 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-xl">⚡</span>
                    <div>
                      <strong>Keep Moving:</strong> Violet speeds up when you're far away, so stay agile!
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-orange-100 border-6 border-black rounded-2xl p-6">
              <h3 className="text-3xl text-orange-900 mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
                🏆 ACHIEVEMENTS TO UNLOCK
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                <div className="bg-white border-2 border-black rounded p-2 text-center">
                  <div className="text-2xl mb-1">🛡️</div>
                  <div className="font-bold">Untouchable</div>
                  <div className="text-xs text-gray-600">Zero wag attacks</div>
                </div>
                <div className="bg-white border-2 border-black rounded p-2 text-center">
                  <div className="text-2xl mb-1">⚡</div>
                  <div className="font-bold">Master Dodger</div>
                  <div className="text-xs text-gray-600">Less than 3 wags</div>
                </div>
                <div className="bg-white border-2 border-black rounded p-2 text-center">
                  <div className="text-2xl mb-1">🧱</div>
                  <div className="font-bold">Barrier Master</div>
                  <div className="text-xs text-gray-600">3 barriers combo</div>
                </div>
                <div className="bg-white border-2 border-black rounded p-2 text-center">
                  <div className="text-2xl mb-1">💻</div>
                  <div className="font-bold">Close Call</div>
                  <div className="text-xs text-gray-600">Laptop at right time</div>
                </div>
                <div className="bg-white border-2 border-black rounded p-2 text-center">
                  <div className="text-2xl mb-1">💖</div>
                  <div className="font-bold">Halfway There</div>
                  <div className="text-xs text-gray-600">3 wag attacks (VS)</div>
                </div>
                <div className="bg-white border-2 border-black rounded p-2 text-center">
                  <div className="text-2xl mb-1">⭐</div>
                  <div className="font-bold">Bananigans!</div>
                  <div className="text-xs text-gray-600">Complete a level</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button 
              onClick={onClose}
              className="bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-12 py-4 rounded-2xl border-6 border-black text-2xl transition-all hover:-translate-y-1 shadow-xl"
              style={{ fontFamily: 'Impact, sans-serif' }}
            >
              GOT IT! LET'S PLAY!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
