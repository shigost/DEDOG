interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

interface AchievementPopupProps {
  achievement: Achievement | null;
  onDismiss: () => void;
}

export function AchievementPopup({ achievement, onDismiss }: AchievementPopupProps) {
  if (!achievement) return null;

  setTimeout(onDismiss, 4000);

  return (
    <div
      className="fixed top-24 right-4 z-50 bg-gradient-to-br from-yellow-300 to-yellow-400 border-6 border-black rounded-2xl p-4 shadow-2xl max-w-sm"
      style={{ animation: 'slide-in 0.5s ease-out' }}
    >
      <div className="flex items-center gap-3">
        <div className="text-5xl" style={{ animation: 'pop 0.8s ease-out infinite' }}>
          {achievement.icon}
        </div>
        <div className="flex-1">
          <div className="text-xs text-purple-700 uppercase tracking-wide">Achievement Unlocked!</div>
          <div className="text-xl text-purple-900" style={{ fontFamily: 'Impact, sans-serif' }}>
            {achievement.title}
          </div>
          <div className="text-sm text-purple-800">{achievement.description}</div>
        </div>
      </div>
      <div className="absolute top-1 right-1">
        <button 
          onClick={onDismiss}
          className="text-purple-900 hover:text-purple-700 text-xl leading-none px-2"
        >
          ×
        </button>
      </div>
    </div>
  );
}
