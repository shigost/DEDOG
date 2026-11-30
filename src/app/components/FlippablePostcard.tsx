import { useState } from 'react';
import { motion } from 'motion/react';

interface FlippablePostcardProps {
  mousePos: { x: number; y: number };
}

export function FlippablePostcard({ mousePos }: FlippablePostcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="relative max-w-4xl w-full h-[600px] md:h-[700px]" style={{ perspective: '2000px' }}>
      <motion.div
        className="relative w-full h-full bg-gradient-to-br from-yellow-50 to-orange-50 border-4 md:border-8 border-black rounded-2xl md:rounded-3xl shadow-2xl"
        style={{ 
          transformStyle: 'preserve-3d',
          boxShadow: '8px 8px 0 rgba(0,0,0,0.3), 12px 12px 0 rgba(0,0,0,0.1)',
        }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        {/* FRONT OF POSTCARD */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-orange-50 border-4 md:border-8 border-black rounded-2xl md:rounded-3xl p-4 md:p-8 lg:p-10 text-center flex flex-col overflow-hidden cursor-pointer"
          style={{
            backfaceVisibility: 'hidden',
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\\"40\\" height=\\"40\\" viewBox=\\"0 0 40 40\\" xmlns=\\"http://www.w3.org/2000/svg\\"%3E%3Cpath d=\\"M0 0h40v40H0z\\" fill=\\"none\\"/%3E%3Cpath d=\\"M0 20h40M20 0v40\\" stroke=\\"%23fef3c7\\" stroke-width=\\"1\\" opacity=\\"0.3\\"/%3E%3C/svg%3E")',
          }}
          onClick={handleFlip}
        >
          {/* Improved Postage Stamp */}
          <motion.div 
            className="absolute top-3 right-3 md:top-6 md:right-6 z-10"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <svg width="80" height="100" viewBox="0 0 80 100" style={{ filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))' }}>
              {/* Stamp border with perforations */}
              <defs>
                <clipPath id="stampPerforation">
                  <rect x="0" y="0" width="80" height="100"/>
                  {/* Top perforations */}
                  {[...Array(9)].map((_, i) => (
                    <circle key={`top-${i}`} cx={5 + i * 9} cy="0" r="2.5"/>
                  ))}
                  {/* Bottom perforations */}
                  {[...Array(9)].map((_, i) => (
                    <circle key={`bottom-${i}`} cx={5 + i * 9} cy="100" r="2.5"/>
                  ))}
                  {/* Left perforations */}
                  {[...Array(11)].map((_, i) => (
                    <circle key={`left-${i}`} cx="0" cy={5 + i * 9} r="2.5"/>
                  ))}
                  {/* Right perforations */}
                  {[...Array(11)].map((_, i) => (
                    <circle key={`right-${i}`} cx="80" cy={5 + i * 9} r="2.5"/>
                  ))}
                </clipPath>
              </defs>
              
              {/* Stamp background gradient */}
              <rect x="0" y="0" width="80" height="100" fill="url(#stampGradient)" clipPath="url(#stampPerforation)"/>
              <defs>
                <linearGradient id="stampGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#FFE5B4', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#FFDAB9', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              
              {/* Stamp border */}
              <rect x="3" y="3" width="74" height="94" fill="none" stroke="#8B7355" strokeWidth="1.5" strokeDasharray="2,2" opacity="0.5"/>
              
              {/* Large avocado illustration */}
              <g transform="translate(40, 40)">
                <ellipse cx="0" cy="0" rx="18" ry="22" fill="#5A8C3A" stroke="#654321" strokeWidth="2"/>
                <ellipse cx="0" cy="0" rx="16" ry="20" fill="#7FB069"/>
                <ellipse cx="0" cy="0" rx="10" ry="12" fill="#C17F4F" stroke="#654321" strokeWidth="2"/>
                <ellipse cx="0" cy="0" rx="7" ry="9" fill="#FFF" opacity="0.9"/>
                {/* Happy face */}
                <circle cx="-4" cy="-2" r="2" fill="#000"/>
                <circle cx="4" cy="-2" r="2" fill="#000"/>
                <path d="M -4 2 Q 0 5 4 2" stroke="#000" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              </g>
              
              {/* "LOVE" text at top */}
              <text x="40" y="16" textAnchor="middle" fill="#C41E3A" fontSize="10" fontWeight="bold" fontFamily="Impact, sans-serif">
                LOVE
              </text>
              
              {/* "DEDOG" text at bottom */}
              <text x="40" y="88" textAnchor="middle" fill="#2E7D32" fontSize="11" fontWeight="bold" fontFamily="'Comic Sans MS', cursive">
                DEDOG
              </text>
              
              {/* Forever value */}
              <text x="40" y="95" textAnchor="middle" fill="#654321" fontSize="7" fontFamily="'Comic Sans MS', cursive">
                FOREVER
              </text>
            </svg>
          </motion.div>

          {/* Decorative corner flourishes */}
          <div className="absolute top-2 left-2 md:top-4 md:left-4 text-2xl md:text-4xl">📖</div>
          <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 text-2xl md:text-4xl">💝</div>
          <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 text-2xl md:text-4xl">🎮</div>

          {/* Floating hearts */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`floating-heart-${i}`}
              className="absolute text-xl md:text-3xl hidden sm:block pointer-events-none"
              style={{
                left: `${10 + i * 15}%`,
                top: i % 2 === 0 ? '8%' : '92%',
              }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 10, -10, 0],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              {i % 3 === 0 ? '💕' : i % 3 === 1 ? '💖' : '💗'}
            </motion.div>
          ))}

          {/* Content wrapper with proper spacing */}
          <div className="flex-1 flex flex-col justify-center items-center space-y-2 md:space-y-3 lg:space-y-4 pointer-events-none">
            {/* "For Taleran" dedication - LARGER */}
            <motion.div
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
              style={{ 
                fontFamily: "'Brush Script MT', cursive",
                color: '#9D4EDD',
                textShadow: '2px 2px 3px rgba(0,0,0,0.2)',
              }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              For Taleran ♡
            </motion.div>

            {/* Main anniversary title */}
            <motion.h1 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
              style={{ 
                fontFamily: 'Impact, sans-serif',
                color: '#FF1493',
                textShadow: '3px 3px 0 #000, -1.5px -1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px 1.5px 0 #000',
                letterSpacing: '1px'
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
            >
              Happy 4th Anniversary!
            </motion.h1>

            {/* Heartfelt message explaining the game */}
            <motion.div
              className="space-y-1 md:space-y-2 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <p 
                className="text-base sm:text-lg md:text-xl lg:text-2xl leading-snug"
                style={{ 
                  fontFamily: "'Quicksand', 'Nunito', 'Fredoka', system-ui, sans-serif",
                  color: '#7C3AED',
                  fontWeight: 600,
                }}
              >
                I made this game so you can
              </p>
              <motion.p 
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
                style={{ 
                  fontFamily: 'Impact, sans-serif',
                  color: '#F97316',
                  textShadow: '4px 4px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000',
                }}
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
              >
                DEDOG ANYTIME! 🥑🐕
              </motion.p>
              <p 
                className="text-sm sm:text-base md:text-lg lg:text-xl leading-snug"
                style={{ 
                  fontFamily: "'Quicksand', 'Nunito', 'Fredoka', system-ui, sans-serif",
                  color: '#059669',
                  fontWeight: 500,
                }}
              >
                (without having to ask me in real life)
              </p>
            </motion.div>

            {/* Love message with sparkles */}
            <motion.div
              className="relative inline-block pt-2 md:pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <motion.p 
                className="text-2xl sm:text-3xl md:text-4xl px-4 md:px-6 py-2 md:py-3 bg-white border-3 md:border-4 border-black rounded-xl inline-block"
                style={{ 
                  fontFamily: 'Impact, sans-serif',
                  color: '#EC4899',
                  textShadow: '2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000',
                  boxShadow: '4px 4px 0 rgba(0,0,0,0.3)',
                }}
                animate={{
                  rotate: [-2, 2, -2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                I love you! ❤️
              </motion.p>
              

              
              {/* From Alyssa signature - LARGER */}
              <motion.p
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-2"
                style={{
                  fontFamily: "'Brush Script MT', cursive",
                  color: '#9D4EDD',
                  textShadow: '2px 2px 3px rgba(0,0,0,0.2)',
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.3,
                  duration: 0.8,
                }}
              >
                From Alyssa
              </motion.p>
              
              {/* Kawaii sparkles around love message */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={`sparkle-${i}`}
                  className="absolute hidden sm:block pointer-events-none"
                  style={{
                    left: i < 4 ? '-20px' : 'calc(100% + 5px)',
                    top: `${10 + i * 15}%`,
                  }}
                  animate={{
                    scale: [0, 1.5, 0],
                    rotate: 360,
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.25,
                  }}
                >
                  <span className="text-xl md:text-2xl">✨</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* RECKLYSS Studios copyright - Adventure Time style */}
          <motion.div
            className="mt-auto pt-2 md:pt-3 border-t-2 md:border-t-3 border-black border-dashed pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <span className="text-lg md:text-xl">🎨</span>
              <p
                className="text-xs sm:text-sm md:text-base"
                style={{
                  fontFamily: "'Quicksand', 'Nunito', system-ui, sans-serif",
                  color: '#6366f1',
                  letterSpacing: '0.5px',
                  fontWeight: 700,
                }}
              >
                Made with love by RECKLYSS Studios
              </p>
              <span className="text-lg md:text-xl">🎨</span>
            </div>
            <p
              className="text-xs md:text-sm"
              style={{
                fontFamily: "'Quicksand', system-ui, sans-serif",
                color: '#64748b',
                fontWeight: 500,
              }}
            >
              © 2025 • A Gift of Infinite Dedogging
            </p>
          </motion.div>
        </motion.div>

        {/* BACK OF POSTCARD - Game Release Cover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-sky-200 via-purple-200 to-pink-200 border-4 md:border-8 border-black rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden cursor-pointer"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            boxShadow: '8px 8px 0 rgba(0,0,0,0.3), 12px 12px 0 rgba(0,0,0,0.1)',
          }}
          onClick={handleFlip}
        >


          {/* Game Release Cover */}
          <div className="relative w-full h-full flex flex-col items-center justify-center p-6 md:p-12 pointer-events-none">
            {/* Sky gradient background */}
            <div className="absolute inset-0 bg-gradient-to-b from-sky-300 to-green-200" style={{ zIndex: 0 }} />
            
            {/* Decorative game elements - barriers */}
            <motion.div
              className="absolute left-4 md:left-12 top-1/3"
              style={{ zIndex: 1 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <svg width="50" height="50" viewBox="0 0 50 50">
                <rect x="5" y="5" width="40" height="40" rx="8" fill="#8B4513" stroke="#000" strokeWidth="4"/>
                <rect x="8" y="8" width="34" height="34" rx="6" fill="#D2691E"/>
                <line x1="15" y1="15" x2="35" y2="35" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
                <line x1="35" y1="15" x2="15" y2="35" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </motion.div>

            <motion.div
              className="absolute right-4 md:right-12 top-1/3"
              style={{ zIndex: 1 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.3, repeat: Infinity, delay: 0.5 }}
            >
              <svg width="50" height="50" viewBox="0 0 50 50">
                <rect x="5" y="5" width="40" height="40" rx="8" fill="#8B4513" stroke="#000" strokeWidth="4"/>
                <rect x="8" y="8" width="34" height="34" rx="6" fill="#D2691E"/>
                <line x1="15" y1="15" x2="35" y2="35" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
                <line x1="35" y1="15" x2="15" y2="35" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </motion.div>

            {/* Collectibles - avocados floating */}
            <motion.div
              className="absolute left-8 md:left-20 bottom-36"
              style={{ zIndex: 2 }}
              animate={{ 
                y: [0, -15, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <svg width="40" height="45" viewBox="0 0 40 45">
                <ellipse cx="20" cy="22" rx="14" ry="18" fill="#5A8C3A" stroke="#000" strokeWidth="3"/>
                <ellipse cx="20" cy="22" rx="12" ry="16" fill="#7FB069"/>
                <ellipse cx="20" cy="22" rx="7" ry="9" fill="#C17F4F" stroke="#000" strokeWidth="2"/>
                <circle cx="18" cy="20" r="2" fill="#000"/>
                <circle cx="22" cy="20" r="2" fill="#000"/>
                <path d="M 17 25 Q 20 27 23 25" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round"/>
              </svg>
            </motion.div>

            <motion.div
              className="absolute right-8 md:right-20 bottom-40"
              style={{ zIndex: 2 }}
              animate={{ 
                y: [0, -12, 0],
                rotate: [0, -10, 10, 0],
              }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.3 }}
            >
              <svg width="40" height="45" viewBox="0 0 40 45">
                <ellipse cx="20" cy="22" rx="14" ry="18" fill="#5A8C3A" stroke="#000" strokeWidth="3"/>
                <ellipse cx="20" cy="22" rx="12" ry="16" fill="#7FB069"/>
                <ellipse cx="20" cy="22" rx="7" ry="9" fill="#C17F4F" stroke="#000" strokeWidth="2"/>
                <circle cx="18" cy="20" r="2" fill="#000"/>
                <circle cx="22" cy="20" r="2" fill="#000"/>
                <path d="M 17 25 Q 20 27 23 25" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round"/>
              </svg>
            </motion.div>
            
            {/* Grass ground */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-green-400 to-green-500 border-t-4 border-black" style={{ zIndex: 1 }} />

            {/* Clouds */}
            <motion.div 
              className="absolute top-12 left-8"
              animate={{ x: [0, 20, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
              style={{ zIndex: 1 }}
            >
              <svg width="100" height="60" viewBox="0 0 100 60">
                <ellipse cx="30" cy="35" rx="20" ry="15" fill="#fff" stroke="#000" strokeWidth="3"/>
                <ellipse cx="50" cy="30" rx="25" ry="18" fill="#fff" stroke="#000" strokeWidth="3"/>
                <ellipse cx="70" cy="35" rx="20" ry="15" fill="#fff" stroke="#000" strokeWidth="3"/>
              </svg>
            </motion.div>

            <motion.div 
              className="absolute top-20 right-12"
              animate={{ x: [0, -15, 0] }}
              transition={{ duration: 10, repeat: Infinity }}
              style={{ zIndex: 1 }}
            >
              <svg width="80" height="50" viewBox="0 0 80 50">
                <ellipse cx="25" cy="28" rx="18" ry="13" fill="#fff" stroke="#000" strokeWidth="3"/>
                <ellipse cx="40" cy="25" rx="20" ry="15" fill="#fff" stroke="#000" strokeWidth="3"/>
                <ellipse cx="55" cy="28" rx="15" ry="12" fill="#fff" stroke="#000" strokeWidth="3"/>
              </svg>
            </motion.div>

            {/* Main Title */}
            <motion.div
              className="relative z-10 text-center mb-4 md:mb-6"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h1
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-1"
                style={{
                  fontFamily: 'Impact, sans-serif',
                  color: '#F97316',
                  textShadow: '5px 5px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000',
                  letterSpacing: '2px',
                }}
              >
                DEDOG
              </h1>
              <motion.div
                className="inline-block px-4 md:px-6 py-2 md:py-3 bg-white border-3 md:border-4 border-black rounded-xl mt-2"
                style={{
                  boxShadow: '4px 4px 0 rgba(0,0,0,0.3)',
                }}
                animate={{
                  rotate: [-1, 1, -1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <p
                  className="text-lg md:text-2xl lg:text-3xl"
                  style={{
                    fontFamily: "'Quicksand', 'Nunito', system-ui, sans-serif",
                    color: '#7C3AED',
                    fontWeight: 700,
                  }}
                >
                  When You Need to Rid Yourself of the Dog! 🐕💨
                </p>
              </motion.div>
            </motion.div>

            {/* Character lineup - ULTRA POLISHED KAWAII DESIGNS */}
            <motion.div 
              className="relative z-20 flex items-end justify-center gap-4 md:gap-8 mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {/* Violet Violator - Professional Kawaii Black Lab */}
              <motion.div
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                }}
              >
                <svg width="100" height="105" viewBox="0 0 100 105">
                  {/* Body - smooth and rounded */}
                  <defs>
                    <radialGradient id="violetBodyGrad" cx="50%" cy="50%">
                      <stop offset="0%" style={{stopColor: '#2a2a2a', stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: '#1a1a1a', stopOpacity: 1}} />
                    </radialGradient>
                  </defs>
                  <ellipse cx="52" cy="73" rx="30" ry="22" fill="url(#violetBodyGrad)" stroke="#000" strokeWidth="3.5"/>
                  {/* Chest highlight */}
                  <ellipse cx="50" cy="74" rx="20" ry="15" fill="#2a2a2a" opacity="0.4"/>
                  
                  {/* Head - perfect round */}
                  <circle cx="36" cy="43" r="27" fill="#1a1a1a" stroke="#000" strokeWidth="3.5"/>
                  <ellipse cx="36" cy="45" rx="20" ry="18" fill="#2a2a2a" opacity="0.3"/>
                  
                  {/* Adorable floppy ears with pink inners */}
                  <g>
                    {/* Left ear */}
                    <ellipse cx="13" cy="46" rx="11" ry="21" fill="#1a1a1a" stroke="#000" strokeWidth="3.5" transform="rotate(-20 13 46)"/>
                    <ellipse cx="13" cy="49" rx="6.5" ry="15" fill="#FFB6C1" transform="rotate(-20 13 49)"/>
                    
                    {/* Right ear */}
                    <ellipse cx="59" cy="46" rx="11" ry="21" fill="#1a1a1a" stroke="#000" strokeWidth="3.5" transform="rotate(20 59 46)"/>
                    <ellipse cx="59" cy="49" rx="6.5" ry="15" fill="#FFB6C1" transform="rotate(20 59 49)"/>
                  </g>
                  
                  {/* Snout - detailed and cute */}
                  <ellipse cx="22" cy="52" rx="14" ry="12" fill="#2a2a2a" stroke="#000" strokeWidth="3.2"/>
                  <ellipse cx="22" cy="52" rx="9" ry="7" fill="#1a1a1a"/>
                  
                  {/* Nose - shiny and detailed */}
                  <ellipse cx="20" cy="52" rx="7" ry="6" fill="#000"/>
                  <ellipse cx="19" cy="51" rx="2.5" ry="2" fill="#4a4a4a"/>
                  <circle cx="18" cy="50" r="1.2" fill="#6a6a6a"/>
                  
                  {/* Eyes - HUGE kawaii eyes with hearts */}
                  <g>
                    {/* Left eye */}
                    <ellipse cx="29" cy="37" rx="9" ry="10" fill="#fff" stroke="#000" strokeWidth="2.8"/>
                    <circle cx="30" cy="38" r="6.5" fill="#8B4513"/>
                    <circle cx="31" cy="36" r="3.5" fill="#000"/>
                    <ellipse cx="32" cy="34.5" rx="1.8" ry="1.5" fill="#fff"/>
                    <circle cx="28" cy="37" r="0.8" fill="#fff" opacity="0.6"/>
                    {/* Heart sparkle in eye */}
                    <text x="30" y="40" textAnchor="middle" fontSize="7" fill="#FF1493">❤</text>
                    
                    {/* Right eye */}
                    <ellipse cx="47" cy="37" rx="9" ry="10" fill="#fff" stroke="#000" strokeWidth="2.8"/>
                    <circle cx="48" cy="38" r="6.5" fill="#8B4513"/>
                    <circle cx="49" cy="36" r="3.5" fill="#000"/>
                    <ellipse cx="50" cy="34.5" rx="1.8" ry="1.5" fill="#fff"/>
                    <circle cx="46" cy="37" r="0.8" fill="#fff" opacity="0.6"/>
                    {/* Heart sparkle in eye */}
                    <text x="48" y="40" textAnchor="middle" fontSize="7" fill="#FF1493">❤</text>
                  </g>
                  
                  {/* Happy mouth line */}
                  <path d="M 15 56 Q 22 59 29 56" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  
                  {/* Tongue - hanging out happily */}
                  <ellipse cx="22" cy="61" rx="7.5" ry="4.5" fill="#FF69B4" stroke="#000" strokeWidth="2.2"/>
                  <ellipse cx="22" cy="60.5" rx="5" ry="2.5" fill="#FF1493" opacity="0.5"/>
                  
                  {/* Wagging tail - energetic */}
                  <path d="M 75 68 Q 86 59 93 68" stroke="#000" strokeWidth="4" fill="none" strokeLinecap="round"/>
                  <path d="M 75 68 Q 86 59 93 68" stroke="#1a1a1a" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
                </svg>
              </motion.div>

              {/* Abogado Avocado - Professional Lawyer Design */}
              <motion.div
                animate={{
                  rotate: [0, -2, 2, 0],
                  y: [0, -7, 0],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                }}
              >
                <svg width="105" height="145" viewBox="0 0 88 135">
                  <defs>
                    {/* Gradient for realistic avocado skin */}
                    <radialGradient id="avocadoSkin" cx="40%" cy="40%">
                      <stop offset="0%" style={{stopColor: '#6FA84F', stopOpacity: 1}} />
                      <stop offset="60%" style={{stopColor: '#5A8C3A', stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: '#4A7A2A', stopOpacity: 1}} />
                    </radialGradient>
                  </defs>
                  
                  {/* Avocado body - beautiful gradient */}
                  <ellipse cx="44" cy="70" rx="37" ry="54" fill="url(#avocadoSkin)" stroke="#000" strokeWidth="3.8"/>
                  <ellipse cx="44" cy="70" rx="31" ry="48" fill="#7FB069"/>
                  <ellipse cx="44" cy="70" rx="29" ry="45" fill="#8BC77A" opacity="0.5"/>
                  
                  {/* The pit (his head) - smooth and polished */}
                  <ellipse cx="44" cy="57" rx="23" ry="27" fill="#C17F4F" stroke="#000" strokeWidth="3.2"/>
                  <ellipse cx="44" cy="57" rx="20" ry="24" fill="#D4936A"/>
                  <ellipse cx="44" cy="59" rx="17" ry="20" fill="#FFF" opacity="0.94"/>
                  
                  {/* Professional round glasses */}
                  <g>
                    {/* Left lens */}
                    <circle cx="35" cy="57" r="9" fill="rgba(255,255,255,0.12)" stroke="#000" strokeWidth="3"/>
                    <circle cx="35" cy="57" r="8" fill="rgba(200,220,255,0.08)"/>
                    <ellipse cx="37" cy="54" rx="2" ry="1.5" fill="#fff" opacity="0.5"/>
                    
                    {/* Bridge */}
                    <line x1="44" y1="57" x2="51.5" y2="57" stroke="#000" strokeWidth="3"/>
                    
                    {/* Right lens */}
                    <circle cx="60.5" cy="57" r="9" fill="rgba(255,255,255,0.12)" stroke="#000" strokeWidth="3"/>
                    <circle cx="60.5" cy="57" r="8" fill="rgba(200,220,255,0.08)"/>
                    <ellipse cx="62.5" cy="54" rx="2" ry="1.5" fill="#fff" opacity="0.5"/>
                    
                    {/* Temples */}
                    <line x1="26" y1="56" x2="20" y2="55" stroke="#000" strokeWidth="2.5" opacity="0.7"/>
                    <line x1="69.5" y1="55" x2="75" y2="55" stroke="#000" strokeWidth="2.5" opacity="0.7"/>
                  </g>
                  
                  {/* Eyes behind glasses - worried expression */}
                  <g>
                    <ellipse cx="35" cy="57" rx="3.8" ry="6" fill="#000"/>
                    <circle cx="35.5" cy="55" r="1.2" fill="#fff"/>
                    <ellipse cx="60.5" cy="57" rx="3.8" ry="6" fill="#000"/>
                    <circle cx="61" cy="55" r="1.2" fill="#fff"/>
                  </g>
                  
                  {/* Worried eyebrows */}
                  <path d="M 28 50 Q 32 48 36 49" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  <path d="M 59 49 Q 63 48 67 50" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  
                  {/* Nervous frown */}
                  <path d="M 35 69 Q 44 67 53 69" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  
                  {/* Multiple sweat drops for stress */}
                  <g>
                    <ellipse cx="28" cy="51" rx="3.8" ry="5" fill="#87CEEB" stroke="#000" strokeWidth="2"/>
                    <ellipse cx="28.5" cy="50" rx="1.5" ry="2" fill="#B0E5FC" opacity="0.7"/>
                    
                    <ellipse cx="24" cy="58" rx="2.8" ry="4" fill="#87CEEB" stroke="#000" strokeWidth="1.8" opacity="0.8"/>
                    <ellipse cx="24.5" cy="57" rx="1" ry="1.5" fill="#B0E5FC" opacity="0.7"/>
                  </g>
                  
                  {/* Professional tie with knot */}
                  <g transform="translate(33, 88)">
                    {/* Collar/knot */}
                    <rect x="8.5" y="0" width="6" height="11" fill="#8B0000" stroke="#000" strokeWidth="2.5"/>
                    {/* Tie body */}
                    <path d="M 8.5 11 L 5 24 L 11.5 32 L 18 24 L 14.5 11 Z" fill="#C41E3A" stroke="#000" strokeWidth="2.8"/>
                    {/* Shadow for depth */}
                    <path d="M 8.5 11 L 5 24 L 11.5 32 Z" fill="#8B0000" opacity="0.35"/>
                    {/* Shine */}
                    <ellipse cx="13" cy="20" rx="2" ry="4" fill="#FF6B6B" opacity="0.3"/>
                  </g>
                  
                  {/* Stubby arms */}
                  <ellipse cx="8.5" cy="74" rx="8.5" ry="6" fill="#5A8C3A" stroke="#000" strokeWidth="3.2"/>
                  <ellipse cx="79.5" cy="74" rx="8.5" ry="6" fill="#5A8C3A" stroke="#000" strokeWidth="3.2"/>
                  <ellipse cx="9" cy="73" rx="4" ry="3" fill="#6FA84F" opacity="0.5"/>
                  <ellipse cx="79" cy="73" rx="4" ry="3" fill="#6FA84F" opacity="0.5"/>
                </svg>
              </motion.div>

              {/* Alyssa Banana - Adorable Helper Design */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 1.5, -1.5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <svg width="75" height="125" viewBox="0 0 72 125">
                  <defs>
                    {/* Beautiful banana gradient */}
                    <linearGradient id="bananaGradient" x1="20%" y1="0%" x2="80%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#FFF59D', stopOpacity: 1}} />
                      <stop offset="40%" style={{stopColor: '#FFF176', stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: '#FFE135', stopOpacity: 1}} />
                    </linearGradient>
                  </defs>
                  
                  {/* Banana body with perfect curve */}
                  <path d="M 36 11 Q 23 17 21 37 Q 19 59 23 82 Q 27 105 36 111 Q 45 105 49 82 Q 53 59 51 37 Q 49 17 36 11 Z" 
                        fill="url(#bananaGradient)" stroke="#000" strokeWidth="3.8"/>
                  
                  {/* Shiny highlight on body */}
                  <ellipse cx="31" cy="32" rx="7" ry="10" fill="#FFF" opacity="0.35"/>
                  <ellipse cx="33" cy="28" rx="4" ry="5" fill="#FFF" opacity="0.25"/>
                  
                  {/* Authentic banana spots */}
                  <ellipse cx="29" cy="70" rx="4" ry="5" fill="#D4AF37" opacity="0.4"/>
                  <ellipse cx="44" cy="85" rx="3.5" ry="4.5" fill="#D4AF37" opacity="0.4"/>
                  <ellipse cx="37" cy="93" rx="3" ry="3.5" fill="#D4AF37" opacity="0.35"/>
                  <ellipse cx="32" cy="80" rx="2.5" ry="3" fill="#D4AF37" opacity="0.3"/>
                  
                  {/* Face area - smooth and clean */}
                  <ellipse cx="36" cy="51" rx="16" ry="14" fill="#FFF" opacity="0.96"/>
                  
                  {/* HUGE sparkling kawaii eyes */}
                  <g>
                    {/* Left eye */}
                    <ellipse cx="29" cy="47" rx="5" ry="6.5" fill="#000"/>
                    <circle cx="30" cy="46" r="3" fill="#fff"/>
                    <circle cx="29.5" cy="44" r="1.3" fill="#fff"/>
                    <circle cx="31" cy="48" r="0.8" fill="#fff" opacity="0.6"/>
                    
                    {/* Right eye */}
                    <ellipse cx="43" cy="47" rx="5" ry="6.5" fill="#000"/>
                    <circle cx="44" cy="46" r="3" fill="#fff"/>
                    <circle cx="43.5" cy="44" r="1.3" fill="#fff"/>
                    <circle cx="45" cy="48" r="0.8" fill="#fff" opacity="0.6"/>
                  </g>
                  
                  {/* Adorable rosy blush */}
                  <ellipse cx="20" cy="53" rx="5" ry="3.8" fill="#FFB6C1" opacity="0.75"/>
                  <ellipse cx="52" cy="53" rx="5" ry="3.8" fill="#FFB6C1" opacity="0.75"/>
                  
                  {/* Sweet happy smile */}
                  <path d="M 28 58 Q 36 64 44 58" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  {/* Smile detail */}
                  <path d="M 30 59 Q 36 62 42 59" stroke="#FF69B4" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5"/>
                  
                  {/* GORGEOUS oversized bow */}
                  <g transform="translate(16, -3)">
                    {/* Left bow loop */}
                    <circle cx="10" cy="11" r="8" fill="#FF1493" stroke="#000" strokeWidth="3.2"/>
                    <ellipse cx="11" cy="9" rx="3" ry="2.5" fill="#FF69B4" opacity="0.8"/>
                    
                    {/* Right bow loop */}
                    <circle cx="30" cy="11" r="8" fill="#FF1493" stroke="#000" strokeWidth="3.2"/>
                    <ellipse cx="29" cy="9" rx="3" ry="2.5" fill="#FF69B4" opacity="0.8"/>
                    
                    {/* Center knot */}
                    <circle cx="20" cy="11" r="5" fill="#C71585" stroke="#000" strokeWidth="2.8"/>
                    <circle cx="20" cy="9.5" r="2" fill="#FF69B4" opacity="0.7"/>
                    
                    {/* Bow ribbons hanging down */}
                    <path d="M 19 16 L 17 22 L 19 20 L 21 22 Z" fill="#FF1493" stroke="#000" strokeWidth="2"/>
                    <path d="M 21 16 L 23 22 L 21 20 L 19 22 Z" fill="#FF1493" stroke="#000" strokeWidth="2"/>
                  </g>
                  
                  {/* Raised helpful arm with detail */}
                  <ellipse cx="54" cy="64" rx="7" ry="12" fill="#FFE135" stroke="#000" strokeWidth="3.2" transform="rotate(-28 54 64)"/>
                  <ellipse cx="56" cy="60" rx="3.5" ry="6" fill="#FFF176" opacity="0.5" transform="rotate(-28 56 60)"/>
                </svg>
              </motion.div>

              {/* Kitty Kookamonga - Professional Sanrio-Style Cat */}
              <motion.div
                animate={{
                  y: [0, -5, 0],
                  rotate: [0, -1.5, 1.5, 0],
                }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                }}
              >
                <svg width="78" height="110" viewBox="0 0 78 110">
                  <defs>
                    {/* Subtle gradient for cat body */}
                    <radialGradient id="kittyBodyGrad" cx="40%" cy="40%">
                      <stop offset="0%" style={{stopColor: '#2a2a2a', stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: '#1a1a1a', stopOpacity: 1}} />
                    </radialGradient>
                  </defs>
                  
                  {/* Chubby body */}
                  <ellipse cx="39" cy="73" rx="24" ry="27" fill="url(#kittyBodyGrad)" stroke="#000" strokeWidth="3.8"/>
                  <ellipse cx="39" cy="76" rx="18" ry="20" fill="#2a2a2a" opacity="0.4"/>
                  
                  {/* Adorable pink collar with golden bell */}
                  <ellipse cx="39" cy="54" rx="15" ry="4" fill="#FF69B4" stroke="#000" strokeWidth="3.2"/>
                  {/* Bell */}
                  <circle cx="39" cy="57.5" r="4" fill="#FFD700" stroke="#000" strokeWidth="2.8"/>
                  <circle cx="39" cy="57" r="2.5" fill="#FFF" opacity="0.7"/>
                  <circle cx="39" cy="55.5" r="1" fill="#FFF"/>
                  <path d="M 37.5 59 L 39 60 L 40.5 59" stroke="#000" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
                  
                  {/* Perfect round head */}
                  <circle cx="39" cy="31" r="27" fill="#1a1a1a" stroke="#000" strokeWidth="3.8"/>
                  
                  {/* Shiny highlights on head */}
                  <ellipse cx="50" cy="19" rx="9" ry="7" fill="#3a3a3a" opacity="0.6"/>
                  <ellipse cx="52" cy="16" rx="4" ry="3" fill="#4a4a4a" opacity="0.5"/>
                  
                  {/* Pointed cat ears - sharp and clean */}
                  <g>
                    {/* Left ear */}
                    <path d="M 17 31 L 10 5 L 29 25 Z" fill="#1a1a1a" stroke="#000" strokeWidth="3.8"/>
                    <path d="M 19 29 L 13 11 L 27 23 Z" fill="#FFB6C1"/>
                    
                    {/* Right ear */}
                    <path d="M 61 31 L 68 5 L 49 25 Z" fill="#1a1a1a" stroke="#000" strokeWidth="3.8"/>
                    <path d="M 59 29 L 65 11 L 51 23 Z" fill="#FFB6C1"/>
                  </g>
                  
                  {/* Elegant whiskers */}
                  <g>
                    {/* Left whiskers */}
                    <line x1="11" y1="34" x2="1" y2="32" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
                    <line x1="11" y1="38" x2="1" y2="38" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
                    <line x1="11" y1="42" x2="1" y2="44" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
                    
                    {/* Right whiskers */}
                    <line x1="67" y1="34" x2="77" y2="32" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
                    <line x1="67" y1="38" x2="77" y2="38" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
                    <line x1="67" y1="42" x2="77" y2="44" stroke="#000" strokeWidth="2.8" strokeLinecap="round"/>
                  </g>
                  
                  {/* ENORMOUS kawaii cat eyes with vertical pupils */}
                  <g>
                    {/* Left eye */}
                    <ellipse cx="27" cy="33" rx="10.5" ry="13" fill="#FFD700" stroke="#000" strokeWidth="3.2"/>
                    <ellipse cx="27" cy="34" rx="8.5" ry="11" fill="#FFEB3B"/>
                    <ellipse cx="27" cy="35" rx="7" ry="9" fill="#FFF9C4" opacity="0.6"/>
                    {/* Vertical slit pupil */}
                    <rect x="25" y="31" width="4" height="11" rx="2" fill="#000"/>
                    <ellipse cx="26" cy="31" rx="2.2" ry="3" fill="#fff"/>
                    <circle cx="26" cy="29" r="1.2" fill="#fff"/>
                    
                    {/* Right eye */}
                    <ellipse cx="51" cy="33" rx="10.5" ry="13" fill="#FFD700" stroke="#000" strokeWidth="3.2"/>
                    <ellipse cx="51" cy="34" rx="8.5" ry="11" fill="#FFEB3B"/>
                    <ellipse cx="51" cy="35" rx="7" ry="9" fill="#FFF9C4" opacity="0.6"/>
                    {/* Vertical slit pupil */}
                    <rect x="49" y="31" width="4" height="11" rx="2" fill="#000"/>
                    <ellipse cx="50" cy="31" rx="2.2" ry="3" fill="#fff"/>
                    <circle cx="50" cy="29" r="1.2" fill="#fff"/>
                  </g>
                  
                  {/* Cute triangular nose */}
                  <circle cx="39" cy="42" r="3" fill="#FF69B4" stroke="#000" strokeWidth="2.2"/>
                  <ellipse cx="39" cy="41.5" rx="1.5" ry="1.2" fill="#FFF" opacity="0.8"/>
                  
                  {/* Mischievous cat smile */}
                  <path d="M 29 46 Q 39 51 49 46" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  {/* Inner mouth detail */}
                  <path d="M 32 47 Q 39 50 46 47" stroke="#2a2a2a" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5"/>
                  
                  {/* Cute little fangs */}
                  <g>
                    <path d="M 36 48 L 36 50.5" stroke="#FFF" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M 42 48 L 42 50.5" stroke="#FFF" strokeWidth="2" strokeLinecap="round"/>
                  </g>
                </svg>
              </motion.div>
            </motion.div>

            {/* Tagline/Description */}
            <motion.div
              className="relative z-10 text-center max-w-2xl px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {/* Main pitch - cleaner design */}
              <div className="space-y-3 mb-4">
                <motion.div
                  className="inline-block px-5 md:px-6 py-2 md:py-3 bg-white/90 backdrop-blur-sm border-3 border-black rounded-2xl shadow-lg"
                  animate={{
                    y: [0, -3, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  <p
                    className="text-lg md:text-xl lg:text-2xl"
                    style={{
                      fontFamily: "'Quicksand', 'Nunito', system-ui, sans-serif",
                      color: '#059669',
                      letterSpacing: '0.5px',
                      fontWeight: 700,
                    }}
                  >
                    ✨ The Ultimate Dog-Dodging Escape Game! ✨
                  </p>
                </motion.div>
                
                <p
                  className="text-base md:text-lg lg:text-xl leading-relaxed px-4"
                  style={{
                    fontFamily: "'Quicksand', 'Nunito', system-ui, sans-serif",
                    color: '#1F2937',
                    textShadow: '2px 2px 0 rgba(255,255,255,0.9)',
                    fontWeight: 600,
                  }}
                >
                  Violet loves Abogado, but he just wants some alone time!
                </p>
              </div>
              
              {/* Feature highlights - cleaner cards */}
              <div className="flex flex-wrap justify-center gap-2 md:gap-3 max-w-xl mx-auto">
                <div className="px-3 md:px-4 py-2 bg-emerald-100/80 border-2 border-black rounded-xl shadow-sm">
                  <p
                    className="text-sm md:text-base"
                    style={{
                      fontFamily: "'Quicksand', 'Nunito', system-ui, sans-serif",
                      color: '#065F46',
                      fontWeight: 600,
                    }}
                  >
                    🥑 Escape & Run
                  </p>
                </div>
                <div className="px-3 md:px-4 py-2 bg-orange-100/80 border-2 border-black rounded-xl shadow-sm">
                  <p
                    className="text-sm md:text-base"
                    style={{
                      fontFamily: "'Quicksand', 'Nunito', system-ui, sans-serif",
                      color: '#9A3412',
                      fontWeight: 600,
                    }}
                  >
                    🚧 Dodge Obstacles
                  </p>
                </div>
                <div className="px-3 md:px-4 py-2 bg-yellow-100/80 border-2 border-black rounded-xl shadow-sm">
                  <p
                    className="text-sm md:text-base"
                    style={{
                      fontFamily: "'Quicksand', 'Nunito', system-ui, sans-serif",
                      color: '#854D0E',
                      fontWeight: 600,
                    }}
                  >
                    🍌 Bananigans
                  </p>
                </div>
                <div className="px-3 md:px-4 py-2 bg-pink-100/80 border-2 border-black rounded-xl shadow-sm">
                  <p
                    className="text-sm md:text-base"
                    style={{
                      fontFamily: "'Quicksand', 'Nunito', system-ui, sans-serif",
                      color: '#9F1239',
                      fontWeight: 600,
                    }}
                  >
                    🐾 Puppy Love
                  </p>
                </div>
                <div className="px-3 md:px-4 py-2 bg-purple-100/80 border-2 border-black rounded-xl shadow-sm">
                  <p
                    className="text-sm md:text-base"
                    style={{
                      fontFamily: "'Quicksand', 'Nunito', system-ui, sans-serif",
                      color: '#6B21A8',
                      fontWeight: 600,
                    }}
                  >
                    ⚡ Power-Ups!
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Mode badges with better styling */}
            <motion.div
              className="relative z-10 flex flex-wrap gap-3 mt-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <div 
                className="px-4 md:px-5 py-2 md:py-3 bg-yellow-300 border-3 border-black rounded-xl" 
                style={{ 
                  fontFamily: "'Quicksand', 'Nunito', system-ui, sans-serif",
                  boxShadow: '3px 3px 0 rgba(0,0,0,0.3)',
                  fontWeight: 700,
                }}
              >
                <span className="text-base md:text-lg">🎮 Solo Adventure Mode</span>
              </div>
              <div 
                className="px-4 md:px-5 py-2 md:py-3 bg-pink-300 border-3 border-black rounded-xl" 
                style={{ 
                  fontFamily: "'Quicksand', 'Nunito', system-ui, sans-serif",
                  boxShadow: '3px 3px 0 rgba(0,0,0,0.3)',
                  fontWeight: 700,
                }}
              >
                <span className="text-base md:text-lg">⚔️ 2-Player Versus</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
