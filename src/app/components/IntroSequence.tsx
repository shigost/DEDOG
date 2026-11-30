import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FlippablePostcard } from './FlippablePostcard';

interface IntroSequenceProps {
  onComplete: () => void;
}

interface ClickHeart {
  id: number;
  x: number;
  y: number;
  rotation: number;
  size: number;
  delay: number;
  emoji: string;
}

export function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [stage, setStage] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [clickHearts, setClickHearts] = useState<ClickHeart[]>([]);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500),    // Abogado running from Violet
      setTimeout(() => setStage(2), 2800),   // Alyssa appears
      setTimeout(() => setStage(3), 5000),   // Kitty appears
      setTimeout(() => setStage(4), 7200),   // Anniversary message
      setTimeout(() => setShowButton(true), 8700), // Show button
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    // Only spawn hearts when the anniversary message is showing
    if (stage < 4) return;

    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💞', '💝'];
    const newHearts: ClickHeart[] = [];
    
    // Spawn 5-8 hearts per click
    const heartCount = Math.floor(Math.random() * 4) + 5;
    
    for (let i = 0; i < heartCount; i++) {
      newHearts.push({
        id: Date.now() + Math.random(),
        x: e.clientX + (Math.random() - 0.5) * 40,
        y: e.clientY + (Math.random() - 0.5) * 40,
        rotation: (Math.random() - 0.5) * 60,
        size: Math.random() * 20 + 20,
        delay: Math.random() * 0.2,
        emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)]
      });
    }
    
    setClickHearts(prev => [...prev, ...newHearts]);
    
    // Remove hearts after animation completes
    setTimeout(() => {
      setClickHearts(prev => prev.filter(heart => !newHearts.includes(heart)));
    }, 2000);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isCardFlipped) {
      setMousePos({ x: e.clientX, y: e.clientY });
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-gradient-to-b from-sky-300 via-pink-200 to-purple-300 overflow-hidden"
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      style={{ cursor: stage >= 4 ? 'pointer' : 'default' }}
    >
      {/* Floating clouds */}
      <motion.div
        className="absolute top-10 left-1/4"
        animate={{ x: [0, 30, 0], y: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="120" height="60" viewBox="0 0 120 60">
          <ellipse cx="30" cy="40" rx="25" ry="20" fill="#fff" stroke="#000" strokeWidth="3" opacity="0.9"/>
          <ellipse cx="60" cy="35" rx="30" ry="25" fill="#fff" stroke="#000" strokeWidth="3" opacity="0.9"/>
          <ellipse cx="90" cy="40" rx="25" ry="20" fill="#fff" stroke="#000" strokeWidth="3" opacity="0.9"/>
        </svg>
      </motion.div>

      <motion.div
        className="absolute top-24 right-1/4"
        animate={{ x: [0, -40, 0], y: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="100" height="50" viewBox="0 0 100 50">
          <ellipse cx="25" cy="30" rx="20" ry="18" fill="#fff" stroke="#000" strokeWidth="3" opacity="0.85"/>
          <ellipse cx="50" cy="25" rx="25" ry="20" fill="#fff" stroke="#000" strokeWidth="3" opacity="0.85"/>
          <ellipse cx="75" cy="30" rx="20" ry="18" fill="#fff" stroke="#000" strokeWidth="3" opacity="0.85"/>
        </svg>
      </motion.div>

      {/* Kawaii sun */}
      <motion.div
        className="absolute top-8 right-12"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg width="80" height="80" viewBox="0 0 80 80">
          {/* Sun rays */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <motion.line
              key={i}
              x1="40"
              y1="40"
              x2="40"
              y2="15"
              stroke="#FFD700"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(${angle} 40 40)`}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
            />
          ))}
          {/* Sun face */}
          <circle cx="40" cy="40" r="18" fill="#FFD700" stroke="#000" strokeWidth="3"/>
          <circle cx="33" cy="36" r="2.5" fill="#000"/>
          <circle cx="47" cy="36" r="2.5" fill="#000"/>
          <path d="M 33 45 Q 40 50 47 45" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>
      </motion.div>

      {/* Stylized ground */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-green-400 to-green-300 border-t-8 border-black">
        <svg width="100%" height="100%" className="opacity-30">
          <pattern id="grass-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <line x1="10" y1="40" x2="10" y2="30" stroke="#2d5016" strokeWidth="2"/>
            <line x1="20" y1="40" x2="20" y2="32" stroke="#2d5016" strokeWidth="2"/>
            <line x1="30" y1="40" x2="30" y2="28" stroke="#2d5016" strokeWidth="2"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grass-pattern)"/>
        </svg>
      </div>

      {/* Animated scene */}
      <div className="relative w-full h-full flex items-center justify-center">
        
        <AnimatePresence>
          {/* Stage 1: Violet chasing Abogado */}
          {stage >= 1 && (
            <>
              {/* Violet Violator - using actual game design */}
              <motion.div
                key="violet-running"
                initial={{ x: -300, y: 0 }}
                animate={{ x: window.innerWidth + 200 }}
                transition={{ duration: 2.3, ease: "linear" }}
                className="absolute z-20"
                style={{ bottom: '35%', left: 0 }}
              >
                <motion.div
                  animate={{ 
                    rotate: [0, -5, 0, -5, 0],
                  }}
                  transition={{ 
                    duration: 0.4,
                    repeat: Infinity,
                  }}
                >
                  <svg width="100" height="80" viewBox="0 0 100 80">
                    {/* Body */}
                    <ellipse cx="50" cy="52" rx="28" ry="16" fill="#1a1a1a" stroke="#000" strokeWidth="4"/>
                    <ellipse cx="46" cy="53" rx="16" ry="10" fill="#2a2a2a" opacity="0.5"/>
                    
                    {/* Head */}
                    <circle cx="25" cy="35" r="22" fill="#1a1a1a" stroke="#000" strokeWidth="4"/>
                    
                    {/* Floppy ears */}
                    <ellipse cx="10" cy="38" rx="9" ry="16" fill="#1a1a1a" stroke="#000" strokeWidth="3" transform="rotate(-15 10 38)"/>
                    <ellipse cx="10" cy="40" rx="5" ry="10" fill="#FFB6C1" transform="rotate(-15 10 40)"/>
                    <ellipse cx="40" cy="38" rx="9" ry="16" fill="#1a1a1a" stroke="#000" strokeWidth="3" transform="rotate(15 40 38)"/>
                    <ellipse cx="40" cy="40" rx="5" ry="10" fill="#FFB6C1" transform="rotate(15 40 40)"/>
                    
                    {/* Snout */}
                    <ellipse cx="12" cy="42" rx="11" ry="9" fill="#2a2a2a" stroke="#000" strokeWidth="3"/>
                    <ellipse cx="12" cy="42" rx="7" ry="5" fill="#1a1a1a"/>
                    
                    {/* Nose */}
                    <ellipse cx="10" cy="42" rx="5" ry="4" fill="#000"/>
                    <ellipse cx="9" cy="41" rx="1.5" ry="1" fill="#333"/>
                    
                    {/* Big happy eyes with hearts */}
                    <ellipse cx="20" cy="28" rx="6" ry="7" fill="#fff" stroke="#000" strokeWidth="2"/>
                    <circle cx="21" cy="29" r="4" fill="#8B4513"/>
                    <circle cx="22" cy="28" r="2" fill="#000"/>
                    <circle cx="23" cy="27" r="1.5" fill="#fff"/>
                    
                    <ellipse cx="32" cy="28" rx="6" ry="7" fill="#fff" stroke="#000" strokeWidth="2"/>
                    <circle cx="33" cy="29" r="4" fill="#8B4513"/>
                    <circle cx="34" cy="28" r="2" fill="#000"/>
                    <circle cx="35" cy="27" r="1.5" fill="#fff"/>
                    
                    {/* Happy tongue */}
                    <ellipse cx="12" cy="48" rx="5" ry="3" fill="#FF69B4" stroke="#000" strokeWidth="1.5"/>
                    <path d="M 6 45 Q 12 49 18 45" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round"/>
                    
                    {/* Tail wagging */}
                    <motion.g
                      animate={{ rotate: [0, 25, -25, 0] }}
                      transition={{ duration: 0.3, repeat: Infinity }}
                      style={{ transformOrigin: '78px 48px' }}
                    >
                      <path d="M 78 48 Q 86 43 93 38" stroke="#1a1a1a" strokeWidth="10" fill="none" strokeLinecap="round"/>
                      <path d="M 78 48 Q 86 43 93 38" stroke="#000" strokeWidth="13" fill="none" strokeLinecap="round" opacity="0.3"/>
                    </motion.g>
                    
                    {/* Legs */}
                    <rect x="32" y="64" width="6" height="12" fill="#1a1a1a" stroke="#000" strokeWidth="3" rx="3"/>
                    <rect x="44" y="64" width="6" height="12" fill="#1a1a1a" stroke="#000" strokeWidth="3" rx="3"/>
                    <rect x="56" y="64" width="6" height="12" fill="#1a1a1a" stroke="#000" strokeWidth="3" rx="3"/>
                    <rect x="68" y="64" width="6" height="12" fill="#1a1a1a" stroke="#000" strokeWidth="3" rx="3"/>
                    
                    {/* Paws */}
                    <ellipse cx="35" cy="74" rx="4" ry="3" fill="#2a2a2a" stroke="#000" strokeWidth="2"/>
                    <ellipse cx="47" cy="74" rx="4" ry="3" fill="#2a2a2a" stroke="#000" strokeWidth="2"/>
                    <ellipse cx="59" cy="74" rx="4" ry="3" fill="#2a2a2a" stroke="#000" strokeWidth="2"/>
                    <ellipse cx="71" cy="74" rx="4" ry="3" fill="#2a2a2a" stroke="#000" strokeWidth="2"/>
                  </svg>
                </motion.div>
                
                {/* Floating hearts showing love */}
                <motion.div className="absolute -top-8 left-12">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={`violet-heart-${i}`}
                      className="absolute"
                      initial={{ y: 0, opacity: 1, scale: 0.5 }}
                      animate={{ 
                        y: -40,
                        opacity: 0,
                        scale: 1
                      }}
                      transition={{
                        duration: 1.5,
                        delay: i * 0.3,
                        repeat: Infinity,
                        repeatDelay: 0.3
                      }}
                      style={{ left: `${i * 15}px` }}
                    >
                      <svg width="20" height="20" viewBox="0 0 20 20">
                        <path d="M 10 18 L 3 11 Q 2 10 2 8 Q 2 6 4 6 Q 6 6 10 10 Q 14 6 16 6 Q 18 6 18 8 Q 18 10 17 11 Z" fill="#FF1493" stroke="#000" strokeWidth="2"/>
                      </svg>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Abogado running away - using actual game design */}
              <motion.div
                key="abogado-running"
                initial={{ x: -200, y: 0 }}
                animate={{ x: window.innerWidth + 300 }}
                transition={{ duration: 2.3, ease: "linear" }}
                className="absolute z-30"
                style={{ bottom: '35%', left: 0 }}
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 3, -3, 0],
                  }}
                  transition={{ 
                    duration: 0.3,
                    repeat: Infinity,
                  }}
                >
                  <svg width="80" height="112" viewBox="0 0 80 112">
                    {/* Large avocado body - main silhouette */}
                    <ellipse cx="40" cy="58" rx="32" ry="45" fill="#5A8C3A" stroke="#000" strokeWidth="4"/>
                    <ellipse cx="40" cy="58" rx="28" ry="40" fill="#7FB069"/>
                    <ellipse cx="40" cy="58" rx="26" ry="37" fill="#8BC77A" opacity="0.5"/>
                    
                    {/* Pit/head IN THE MIDDLE of the body */}
                    <ellipse cx="40" cy="53" rx="22" ry="24" fill="#C17F4F" stroke="#000" strokeWidth="3"/>
                    <ellipse cx="40" cy="53" rx="19" ry="21" fill="#D4936A"/>
                    
                    {/* Face background */}
                    <ellipse cx="40" cy="55" rx="16" ry="18" fill="#FFF" opacity="0.85"/>
                    
                    {/* Scared eyes */}
                    <circle cx="33" cy="51" r="4" fill="#fff" stroke="#000" strokeWidth="2"/>
                    <circle cx="33" cy="50" r="2.5" fill="#000"/>
                    <circle cx="47" cy="51" r="4" fill="#fff" stroke="#000" strokeWidth="2"/>
                    <circle cx="47" cy="50" r="2.5" fill="#000"/>
                    
                    {/* Sweat drop */}
                    <motion.g
                      animate={{ y: [0, 5, 5, 0], opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                    >
                      <ellipse cx="50" cy="46" rx="3" ry="4" fill="#87CEEB" stroke="#000" strokeWidth="1.5"/>
                    </motion.g>
                    
                    {/* Worried mouth */}
                    <path d="M 33 63 Q 40 59 47 63" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>
                    
                    {/* Arms */}
                    <ellipse cx="8" cy="53" rx="8" ry="5" fill="#5A8C3A" stroke="#000" strokeWidth="3"/>
                    <ellipse cx="72" cy="53" rx="8" ry="5" fill="#5A8C3A" stroke="#000" strokeWidth="3"/>
                    
                    {/* Running legs with animation */}
                    <motion.ellipse 
                      cx="28" 
                      animate={{ cy: [100, 98, 100] }}
                      transition={{ duration: 0.3, repeat: Infinity }}
                      rx="6" 
                      ry="8" 
                      fill="#5A8C3A" 
                      stroke="#000" 
                      strokeWidth="3"
                    />
                    <motion.ellipse 
                      cx="52" 
                      animate={{ cy: [100, 102, 100] }}
                      transition={{ duration: 0.3, repeat: Infinity }}
                      rx="6" 
                      ry="8" 
                      fill="#5A8C3A" 
                      stroke="#000" 
                      strokeWidth="3"
                    />
                    
                    {/* Lawyer hair - black with Superman curl - positioned on the pit/head */}
                    <path d="M 15 26 Q 10 16 12 11 Q 15 6 20 4 Q 25 2 30 2 Q 35 1 40 1 Q 50 1 55 2 Q 60 3 65 6 Q 68 9 68 14 Q 68 20 65 24" 
                          fill="#1A1A1A" stroke="#000" strokeWidth="3"/>
                    <path d="M 20 4 Q 25 6 30 8 Q 35 10 40 11" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                    <path d="M 38 21 Q 36 16 34 14 Q 32 12 30 13 Q 28 14 27 17 Q 26 20 28 22" fill="#1A1A1A" stroke="#000" strokeWidth="3"/>
                    <ellipse cx="48" cy="8" rx="6" ry="3" fill="#3D3D3D" opacity="0.5"/>
                    
                    {/* Glasses - positioned on the face */}
                    <g transform="translate(17, 38)">
                      <circle cx="11" cy="9" r="8" fill="none" stroke="#000" strokeWidth="3"/>
                      <ellipse cx="11" cy="9" rx="7" ry="7" fill="#87CEEB" opacity="0.25"/>
                      <line x1="19" y1="9" x2="27" y2="9" stroke="#000" strokeWidth="3"/>
                      <circle cx="35" cy="9" r="8" fill="none" stroke="#000" strokeWidth="3"/>
                      <ellipse cx="35" cy="9" rx="7" ry="7" fill="#87CEEB" opacity="0.25"/>
                      <circle cx="9" cy="7" r="2.5" fill="#fff" opacity="0.8"/>
                      <circle cx="33" cy="7" r="2.5" fill="#fff" opacity="0.8"/>
                    </g>
                    
                    {/* Tie */}
                    <polygon points="40,72 36,80 44,80" fill="#C41E3A" stroke="#000" strokeWidth="2"/>
                    <polygon points="37,80 43,80 41,102 39,102" fill="#C41E3A" stroke="#000" strokeWidth="2"/>
                    
                    {/* Briefcase */}
                    <g transform="translate(54, 76)">
                      <rect x="2" y="6" width="24" height="14" rx="2" fill="#8B4513" stroke="#000" strokeWidth="3"/>
                      <rect x="4" y="8" width="20" height="10" fill="#A0522D"/>
                      <path d="M 10 6 Q 10 2 14 2 Q 18 2 18 6" stroke="#000" strokeWidth="2.5" fill="none"/>
                      <rect x="12" y="11" width="4" height="3" fill="#FFD700" stroke="#000" strokeWidth="1.5"/>
                    </g>
                  </svg>
                </motion.div>
                
                {/* Speed lines */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full">
                  <svg width="30" height="80" viewBox="0 0 30 80">
                    <motion.line 
                      x1="0" y1="20" x2="25" y2="20" 
                      stroke="#000" strokeWidth="3" opacity="0.4"
                      animate={{ x1: [0, 5, 0], x2: [25, 30, 25] }}
                      transition={{ duration: 0.3, repeat: Infinity }}
                    />
                    <motion.line 
                      x1="5" y1="35" x2="28" y2="35" 
                      stroke="#000" strokeWidth="3" opacity="0.5"
                      animate={{ x1: [5, 10, 5], x2: [28, 33, 28] }}
                      transition={{ duration: 0.3, repeat: Infinity, delay: 0.1 }}
                    />
                    <motion.line 
                      x1="0" y1="50" x2="25" y2="50" 
                      stroke="#000" strokeWidth="3" opacity="0.4"
                      animate={{ x1: [0, 5, 0], x2: [25, 30, 25] }}
                      transition={{ duration: 0.3, repeat: Infinity, delay: 0.2 }}
                    />
                  </svg>
                </div>
              </motion.div>
            </>
          )}

          {/* Stage 2: Alyssa Banana appears */}
          {stage >= 2 && (
            <motion.div
              key="alyssa-running"
              initial={{ x: -250, y: 0, opacity: 0 }}
              animate={{ x: window.innerWidth + 250, opacity: 1 }}
              transition={{ duration: 2.2, ease: "linear" }}
              className="absolute z-25"
              style={{ bottom: '37%', left: 0 }}
            >
              <motion.div
                animate={{ 
                  rotate: [0, -4, 4, 0],
                }}
                transition={{ 
                  duration: 0.35,
                  repeat: Infinity,
                }}
              >
                <svg width="64" height="112" viewBox="0 0 64 112">
                  {/* Main banana shape */}
                  <path d="M 32 10 Q 20 15 18 35 Q 16 55 20 75 Q 24 95 32 100 Q 40 95 44 75 Q 48 55 46 35 Q 44 15 32 10 Z" 
                        fill="#FFE135" stroke="#000" strokeWidth="4"/>
                  <path d="M 32 15 Q 24 20 23 35 Q 22 55 25 75 Q 28 90 32 94 Q 36 90 39 75 Q 42 55 41 35 Q 40 20 32 15 Z" 
                        fill="#FFF68F"/>
                  
                  {/* Brown spots */}
                  <ellipse cx="26" cy="30" rx="4" ry="3" fill="#8B6914" opacity="0.6"/>
                  <ellipse cx="38" cy="45" rx="3" ry="4" fill="#8B6914" opacity="0.6"/>
                  <ellipse cx="30" cy="65" rx="3" ry="3" fill="#8B6914" opacity="0.6"/>
                  
                  {/* Stem */}
                  <rect x="29" y="5" width="6" height="8" fill="#7CB342" stroke="#000" strokeWidth="2"/>
                  
                  {/* Face background */}
                  <ellipse cx="32" cy="48" rx="14" ry="12" fill="#FFF" opacity="0.85"/>
                  
                  {/* Happy eyes with eyelashes */}
                  <circle cx="26" cy="42" r="3.5" fill="#000"/>
                  <circle cx="38" cy="42" r="3.5" fill="#000"/>
                  <circle cx="27" cy="41" r="1" fill="#fff"/>
                  <circle cx="39" cy="41" r="1" fill="#fff"/>
                  
                  {/* Eyelashes */}
                  <path d="M 23 39 L 21 37" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M 24 37 L 23 34" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M 29 39 L 31 37" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M 35 39 L 33 37" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M 40 37 L 41 34" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M 41 39 L 43 37" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
                  
                  {/* Big smile */}
                  <path d="M 24 52 Q 32 58 40 52" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  
                  {/* Blush */}
                  <ellipse cx="18" cy="50" rx="4" ry="3" fill="#FF69B4" opacity="0.4"/>
                  <ellipse cx="46" cy="50" rx="4" ry="3" fill="#FF69B4" opacity="0.4"/>
                  
                  {/* Arms */}
                  <ellipse cx="6" cy="60" rx="6" ry="4" fill="#FFE135" stroke="#000" strokeWidth="3"/>
                  <ellipse cx="58" cy="60" rx="6" ry="4" fill="#FFE135" stroke="#000" strokeWidth="3"/>
                  
                  {/* Running legs */}
                  <motion.ellipse 
                    cx="24" 
                    animate={{ cy: [105, 103, 105] }}
                    transition={{ duration: 0.3, repeat: Infinity }}
                    rx="5" 
                    ry="8" 
                    fill="#FFE135" 
                    stroke="#000" 
                    strokeWidth="3"
                  />
                  <motion.ellipse 
                    cx="40" 
                    animate={{ cy: [105, 107, 105] }}
                    transition={{ duration: 0.3, repeat: Infinity }}
                    rx="5" 
                    ry="8" 
                    fill="#FFE135" 
                    stroke="#000" 
                    strokeWidth="3"
                  />
                  
                  {/* Pink bow on top */}
                  <g transform="translate(14, -4)">
                    <circle cx="8" cy="10" r="7" fill="#FF1493" stroke="#000" strokeWidth="3"/>
                    <ellipse cx="7" cy="8" rx="3" ry="4" fill="#FF69B4" opacity="0.6"/>
                    <circle cx="28" cy="10" r="7" fill="#FF1493" stroke="#000" strokeWidth="3"/>
                    <ellipse cx="27" cy="8" rx="3" ry="4" fill="#FF69B4" opacity="0.6"/>
                    <circle cx="18" cy="10" r="4" fill="#C71585" stroke="#000" strokeWidth="2.5"/>
                    <path d="M 18 14 L 16 20" stroke="#FF1493" strokeWidth="3" strokeLinecap="round"/>
                    <path d="M 18 14 L 20 20" stroke="#FF1493" strokeWidth="3" strokeLinecap="round"/>
                  </g>
                  
                  {/* Heart necklace */}
                  <path d="M 32 58 L 27 53 Q 26 52 26 50 Q 26 48 28 48 Q 30 48 32 50 Q 34 48 36 48 Q 38 48 38 50 Q 38 52 37 53 Z" 
                        fill="#FF69B4" stroke="#000" strokeWidth="2"/>
                </svg>
              </motion.div>
            </motion.div>
          )}

          {/* Stage 3: Kitty appears */}
          {stage >= 3 && (
            <motion.div
              key="kitty-running"
              initial={{ x: -250, y: 0, opacity: 0, scale: 0.8 }}
              animate={{ x: window.innerWidth + 200, opacity: 1, scale: 1 }}
              transition={{ duration: 2, ease: "linear" }}
              className="absolute z-28"
              style={{ bottom: '36%', left: 0 }}
            >
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ 
                  duration: 0.25,
                  repeat: Infinity,
                }}
              >
                {/* Kawaii sparkles */}
                <motion.div
                  className="absolute -top-8 -right-8"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  <svg width="40" height="40" viewBox="0 0 40 40">
                    <path d="M 10 10 L 12 12 L 10 14 L 8 12 Z" fill="#FFD700" stroke="#FFF" strokeWidth="0.5"/>
                    <path d="M 10 8 L 10 16" stroke="#FFD700" strokeWidth="1" strokeLinecap="round"/>
                    <path d="M 6 12 L 14 12" stroke="#FFD700" strokeWidth="1" strokeLinecap="round"/>
                    
                    <path d="M 30 25 L 32 27 L 30 29 L 28 27 Z" fill="#FF69B4" stroke="#FFF" strokeWidth="0.5"/>
                    <path d="M 30 23 L 30 31" stroke="#FF69B4" strokeWidth="1" strokeLinecap="round"/>
                    <path d="M 26 27 L 34 27" stroke="#FF69B4" strokeWidth="1" strokeLinecap="round"/>
                  </svg>
                </motion.div>
                
                <svg width="80" height="112" viewBox="0 0 80 112">
                  {/* Body */}
                  <ellipse cx="40" cy="68" rx="26" ry="30" fill="#1a1a1a" stroke="#000" strokeWidth="4"/>
                  <ellipse cx="40" cy="72" rx="20" ry="22" fill="#2a2a2a" opacity="0.6"/>
                  
                  {/* Collar with bell */}
                  <ellipse cx="40" cy="54" rx="16" ry="5" fill="#FF69B4" stroke="#000" strokeWidth="3"/>
                  <circle cx="40" cy="58" r="4" fill="#FFD700" stroke="#000" strokeWidth="2"/>
                  <circle cx="40" cy="58" r="2" fill="#FFF" opacity="0.7"/>
                  <path d="M 38 60 L 40 61 L 42 60" stroke="#000" strokeWidth="1.5" fill="none"/>
                  
                  {/* Head */}
                  <circle cx="40" cy="28" r="30" fill="#1a1a1a" stroke="#000" strokeWidth="4"/>
                  <ellipse cx="40" cy="32" rx="20" ry="18" fill="#2a2a2a" opacity="0.5"/>
                  
                  {/* Head highlights */}
                  <ellipse cx="50" cy="15" rx="8" ry="6" fill="#3a3a3a" opacity="0.6"/>
                  <ellipse cx="52" cy="12" rx="4" ry="3" fill="#4a4a4a" opacity="0.5"/>
                  
                  {/* Pointed cat ears */}
                  <path d="M 14 28 L 8 2 L 26 20 Z" fill="#1a1a1a" stroke="#000" strokeWidth="4"/>
                  <path d="M 66 28 L 72 2 L 54 20 Z" fill="#1a1a1a" stroke="#000" strokeWidth="4"/>
                  <path d="M 16 24 L 11 8 L 23 19 Z" fill="#FFB6C1"/>
                  <path d="M 64 24 L 69 8 L 57 19 Z" fill="#FFB6C1"/>
                  
                  {/* Whiskers */}
                  <line x1="8" y1="32" x2="0" y2="30" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  <line x1="8" y1="36" x2="0" y2="36" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  <line x1="8" y1="40" x2="0" y2="42" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  <line x1="72" y1="32" x2="80" y2="30" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  <line x1="72" y1="36" x2="80" y2="36" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  <line x1="72" y1="40" x2="80" y2="42" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  
                  {/* Big kawaii cat eyes */}
                  <ellipse cx="28" cy="28" rx="11" ry="13" fill="#FFD700" stroke="#000" strokeWidth="3"/>
                  <ellipse cx="52" cy="28" rx="11" ry="13" fill="#FFD700" stroke="#000" strokeWidth="3"/>
                  <ellipse cx="28" cy="28" rx="1.5" ry="9" fill="#000"/>
                  <ellipse cx="52" cy="28" rx="1.5" ry="9" fill="#000"/>
                  
                  {/* Sparkle highlights in eyes */}
                  <circle cx="30" cy="24" r="3" fill="#fff"/>
                  <circle cx="54" cy="24" r="3" fill="#fff"/>
                  <circle cx="26" cy="30" r="1.5" fill="#fff" opacity="0.8"/>
                  <circle cx="50" cy="30" r="1.5" fill="#fff" opacity="0.8"/>
                  
                  {/* Small pink nose - Sanrio style */}
                  <ellipse cx="40" cy="38" rx="2.5" ry="2" fill="#FF69B4" stroke="#000" strokeWidth="1.5"/>
                  
                  {/* Cute smile */}
                  <path d="M 32 42 L 37 45 L 40 44 L 43 45 L 48 42" stroke="#000" strokeWidth="2" fill="none"/>
                  
                  {/* Running legs */}
                  <motion.rect 
                    x="25" 
                    animate={{ y: [98, 96, 98] }}
                    transition={{ duration: 0.25, repeat: Infinity }}
                    width="6" 
                    height="14" 
                    fill="#1a1a1a" 
                    stroke="#000" 
                    strokeWidth="2"
                  />
                  <motion.rect 
                    x="34" 
                    animate={{ y: [98, 100, 98] }}
                    transition={{ duration: 0.25, repeat: Infinity }}
                    width="6" 
                    height="14" 
                    fill="#1a1a1a" 
                    stroke="#000" 
                    strokeWidth="2"
                  />
                  <motion.rect 
                    x="40" 
                    animate={{ y: [98, 96, 98] }}
                    transition={{ duration: 0.25, repeat: Infinity, delay: 0.125 }}
                    width="6" 
                    height="14" 
                    fill="#1a1a1a" 
                    stroke="#000" 
                    strokeWidth="2"
                  />
                  <motion.rect 
                    x="49" 
                    animate={{ y: [98, 100, 98] }}
                    transition={{ duration: 0.25, repeat: Infinity, delay: 0.125 }}
                    width="6" 
                    height="14" 
                    fill="#1a1a1a" 
                    stroke="#000" 
                    strokeWidth="2"
                  />
                </svg>
              </motion.div>
            </motion.div>
          )}

          {/* Stage 4: Heartfelt storybook dedication - Adventure Time style */}
          {stage >= 4 && (
            <motion.div
              key="anniversary-message"
              initial={{ scale: 0, opacity: 0, rotate: -5 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
              className="fixed z-50 w-full flex items-center justify-center px-4"
              style={{ 
                top: '28%', 
                transform: 'translateY(-50%)',
              }}
            >
              <FlippablePostcard mousePos={mousePos} />
            </motion.div>
          )}

          {/* Show button - centered, playful Adventure Time style */}
          {showButton && (
            <motion.div
              key="lets-dedog-button"
              initial={{ y: 100, opacity: 0, scale: 0.5 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.6 }}
              className="fixed z-50 w-full flex items-center justify-center px-4"
              style={{ 
                bottom: '5%'
              }}
            >
              <motion.button
                onClick={onComplete}
                className="relative px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl border-4 md:border-8 border-black rounded-2xl md:rounded-3xl shadow-2xl cursor-pointer overflow-hidden"
                style={{
                  fontFamily: 'Impact, sans-serif',
                  background: 'linear-gradient(to bottom, #FFE135, #F4D03F)',
                  textShadow: '3px 3px 0 #000, -1.5px -1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px 1.5px 0 #000',
                  color: '#7C3AED',
                  boxShadow: '6px 6px 0 rgba(0,0,0,0.3), 0 0 30px rgba(255, 225, 53, 0.5)'
                }}
                whileHover={{ 
                  scale: 1.15,
                  boxShadow: '12px 12px 0 rgba(0,0,0,0.4), 0 0 40px rgba(255, 225, 53, 0.7)',
                  rotate: [-2, 2, -2]
                }}
                whileTap={{ 
                  scale: 0.95,
                  boxShadow: '4px 4px 0 rgba(0,0,0,0.3)'
                }}
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  y: {
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut"
                  },
                  hover: {
                    duration: 0.3
                  }
                }}
              >
                {/* Shine effect on button */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                  style={{
                    transform: 'skewX(-20deg)',
                  }}
                />
                <span className="relative z-10">Let's DEDOG! 🥑</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating hearts decoration */}
        {stage >= 4 && (
          <>
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={`heart-${i}`}
                className="absolute text-3xl md:text-4xl z-10"
                initial={{ 
                  x: (Math.random() * window.innerWidth),
                  y: window.innerHeight + 50,
                  opacity: 0.8,
                  rotate: Math.random() * 360
                }}
                animate={{
                  y: -100,
                  opacity: [0.8, 1, 0.8, 0],
                  rotate: Math.random() * 360 + 360
                }}
                transition={{
                  duration: 4 + Math.random() * 3,
                  delay: Math.random() * 2,
                  repeat: Infinity,
                  repeatDelay: Math.random() * 3,
                  ease: "easeInOut"
                }}
              >
                {i % 3 === 0 ? '❤️' : i % 3 === 1 ? '💕' : '💖'}
              </motion.div>
            ))}
          </>
        )}

        {/* Click-spawned hearts */}
        <AnimatePresence>
          {clickHearts.map((heart) => (
            <motion.div
              key={heart.id}
              className="absolute pointer-events-none z-50"
              initial={{ 
                x: heart.x,
                y: heart.y,
                opacity: 1,
                scale: 0,
                rotate: heart.rotation
              }}
              animate={{
                y: heart.y - 150,
                opacity: 0,
                scale: 1.5,
                rotate: heart.rotation + 180
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.5,
                delay: heart.delay,
                ease: "easeOut"
              }}
              style={{
                fontSize: `${heart.size}px`,
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
              }}
            >
              {heart.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
