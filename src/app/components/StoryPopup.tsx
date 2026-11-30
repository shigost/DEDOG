interface StoryPopupProps {
  onClose: () => void;
}

export function StoryPopup({ onClose }: StoryPopupProps) {
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" 
      onClick={onClose}
      style={{ animation: 'fade-in 0.3s ease-out' }}
    >
      <div 
        className="bg-gradient-to-br from-yellow-200 to-yellow-300 border-8 border-black rounded-3xl p-8 shadow-2xl max-w-2xl w-full"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'bounce-in 0.5s ease-out' }}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl text-purple-900" style={{ fontFamily: 'Impact, sans-serif' }}>
            📖 THE STORY
          </h2>
          <button
            onClick={onClose}
            className="text-3xl hover:scale-110 transition-transform"
            aria-label="Close"
          >
            ❌
          </button>
        </div>
        
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          <div className="bg-green-100 border-4 border-black rounded-xl p-4">
            <p className="text-lg">
              <strong className="text-green-800">🥑 Abogado Avocado</strong> - A hard-working lawyer who craves 
              peace and quiet. But Violet Violator won't give him a moment's rest!
            </p>
          </div>
          <div className="bg-pink-100 border-4 border-black rounded-xl p-4">
            <p className="text-lg">
              <strong className="text-pink-800">🍌 Alyssa Banana</strong> - Team Violet Violator forever! She'll help 
              the sweet pup deliver maximum love and wag attacks!
            </p>
          </div>
          <div className="bg-gray-100 border-4 border-black rounded-xl p-4">
            <p className="text-lg">
              <strong className="text-gray-800">🐕 Violet Violator</strong> - The black lab who adores Abogado with 
              her whole heart. All she wants is to be near him... ALWAYS.
            </p>
          </div>
          <div className="bg-purple-100 border-4 border-black rounded-xl p-4">
            <p className="text-lg">
              <strong className="text-purple-900">🐱 Kitty Kookamonga</strong> - A mysterious black cat 
              with enigmatic motives. Sometimes helps, sometimes hinders... always plotting!
            </p>
          </div>
        </div>
        
        <div className="mt-6 text-center">
          <button
            onClick={onClose}
            className="px-8 py-3 bg-gradient-to-br from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white border-4 border-black rounded-xl shadow-lg transition-all hover:scale-105"
            style={{ fontFamily: 'Impact, sans-serif' }}
          >
            Got It! 👍
          </button>
        </div>
      </div>
    </div>
  );
}
