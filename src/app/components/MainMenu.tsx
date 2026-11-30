import { useState } from 'react';
import { Cloud, GrassTuft, Hill, MushroomHouse, Mountain, ForestTree, WaterChannel, DuffyBoat } from './Environment';
import { Tutorial } from './Tutorial';
import { StatsPanel } from './StatsPanel';
import { StoryPopup } from './StoryPopup';
import { SaveData } from '../utils/saveSystem';
import { AdventureButton, SmallButton } from './AdventureButton';
import { Butterfly, Flower, Bird, Sparkle } from './AnimatedDecorations';
import { Kitty } from './Kitty';

interface MainMenuProps {
  onStartAdventure: () => void;
  onStartVersus: () => void;
  currentLevel: number;
  saveData: SaveData;
}

export function MainMenu({ onStartAdventure, onStartVersus, currentLevel, saveData }: MainMenuProps) {
  const [showTutorial, setShowTutorial] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showStory, setShowStory] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-sky-300 to-green-300 flex items-start justify-center pt-8 md:pt-16 px-4 md:px-8 pb-24 overflow-hidden relative">
      {/* Mountains at horizon - furthest back */}
      <Mountain x={-100} width={500} height={280} color="#9AA5B8" snowCap={true} />
      <Mountain x={350} width={450} height={260} color="#8E9AAF" snowCap={true} />
      <Mountain x={750} width={550} height={300} color="#9AA5B8" snowCap={true} />
      <Mountain x={1200} width={480} height={270} color="#8E9AAF" snowCap={true} />
      <Mountain x={1600} width={520} height={290} color="#9AA5B8" snowCap={true} />
      
      {/* Far distant hills - lightest green, MUCH TALLER */}
      <Hill x={-200} width={700} height={520} color="#A8D08D" />
      <Hill x={400} width={750} height={540} color="#B4D7A8" />
      <Hill x={1000} width={700} height={530} color="#A8D08D" />
      <Hill x={1600} width={800} height={525} color="#B4D7A8" />
      
      {/* Mid-distant hills - medium green, TALLER */}
      <Hill x={-250} width={750} height={600} color="#93C47D" />
      <Hill x={450} width={800} height={620} color="#9CCC65" />
      <Hill x={1050} width={750} height={610} color="#93C47D" />
      <Hill x={1650} width={820} height={605} color="#9CCC65" />
      
      {/* Near-distant hills - darker green, TALLER */}
      <Hill x={-150} width={650} height={660} color="#7CB342" />
      <Hill x={500} width={700} height={680} color="#8BC34A" />
      <Hill x={1100} width={680} height={670} color="#7CB342" />
      <Hill x={1700} width={720} height={665} color="#8BC34A" />
      
      {/* Forest layer - behind mushroom houses */}
      <ForestTree x={50} y={window.innerHeight - 650} variant={1} />
      <ForestTree x={140} y={window.innerHeight - 680} variant={2} />
      <ForestTree x={250} y={window.innerHeight - 640} variant={3} />
      <ForestTree x={350} y={window.innerHeight - 670} variant={1} />
      <ForestTree x={500} y={window.innerHeight - 660} variant={2} />
      <ForestTree x={620} y={window.innerHeight - 690} variant={3} />
      <ForestTree x={750} y={window.innerHeight - 650} variant={1} />
      <ForestTree x={870} y={window.innerHeight - 680} variant={2} />
      <ForestTree x={1000} y={window.innerHeight - 665} variant={3} />
      <ForestTree x={1120} y={window.innerHeight - 640} variant={1} />
      <ForestTree x={1250} y={window.innerHeight - 670} variant={2} />
      <ForestTree x={1380} y={window.innerHeight - 655} variant={3} />
      <ForestTree x={1520} y={window.innerHeight - 685} variant={1} />
      <ForestTree x={1650} y={window.innerHeight - 650} variant={2} />
      <ForestTree x={1780} y={window.innerHeight - 675} variant={3} />
      <ForestTree x={1900} y={window.innerHeight - 660} variant={1} />
      
      {/* Animated clouds - spread out more with varied puff counts (1, 2, or 3 puffs) - on TOP of everything */}
      <Cloud x={50} y={40} size="large" variant={2} />
      <Cloud x={500} y={70} size="small" variant={3} />
      <Cloud x={900} y={45} size="medium" variant={1} />
      <Cloud x={1300} y={85} size="small" variant={2} />
      <Cloud x={1650} y={55} size="medium" variant={3} />
      
      {/* Animated Decorations */}
      <Butterfly x={200} y={150} delay={0} />
      <Butterfly x={800} y={200} delay={1} />
      <Bird startX={-50} y={100} duration={12} />
      <Sparkle x={150} y={50} delay={0} />
      <Sparkle x={950} y={80} delay={0.5} />
      <Sparkle x={500} y={30} delay={1} />
      
      {/* Foreground hills - main layer, VERY TALL to create valley effect */}
      <Hill x={-300} width={900} height={720} color="#689F38" />
      <Hill x={450} width={850} height={740} color="#5F8E3E" />
      <Hill x={1100} width={900} height={730} color="#689F38" />
      <Hill x={1800} width={800} height={725} color="#5F8E3E" />
      
      {/* Mushroom Houses - Adventure Time neighborhood on foreground hills! */}
      <MushroomHouse x={-50} y={window.innerHeight - 800} variant={1} />
      <MushroomHouse x={400} y={window.innerHeight - 860} variant={2} />
      <MushroomHouse x={900} y={window.innerHeight - 820} variant={3} />
      <MushroomHouse x={1350} y={window.innerHeight - 800} variant={1} />
      <MushroomHouse x={1700} y={window.innerHeight - 780} variant={2} />
      
      {/* Water Channel in foreground valley with Duffy boats */}
      <WaterChannel y={window.innerHeight - 200} height={200} width={window.innerWidth} />
      
      {/* Grass tufts & flowers - behind boats */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <GrassTuft x={120} y={window.innerHeight - 325} />
        <Flower x={180} y={window.innerHeight - 335} color="#FF69B4" size="small" />
        <GrassTuft x={400} y={window.innerHeight - 350} />
        <Flower x={550} y={window.innerHeight - 385} color="#FFD700" size="medium" />
        <GrassTuft x={700} y={window.innerHeight - 375} />
        <Flower x={850} y={window.innerHeight - 380} color="#FFA500" size="small" />
        <GrassTuft x={1050} y={window.innerHeight - 340} />
        <Flower x={1150} y={window.innerHeight - 345} color="#FF1493" size="small" />
        <GrassTuft x={1350} y={window.innerHeight - 340} />
        <Flower x={1450} y={window.innerHeight - 345} color="#7C3AED" size="medium" />
        <GrassTuft x={1650} y={window.innerHeight - 325} />
        <Flower x={1750} y={window.innerHeight - 330} color="#FF69B4" size="small" />
      </div>
      
      {/* Kitty Kookamonga - sneaking around, behind boats */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Kitty 
          x={window.innerWidth - 200} 
          y={window.innerHeight - 280} 
          facing="left" 
          expression="plotting" 
          isMoving={false}
        />
      </div>
      
      {/* Duffy boats cruising - FOREGROUND with pun names, scaled by depth */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', zIndex: 5, pointerEvents: 'none' }}>
        <DuffyBoat startX={-800} y={window.innerHeight - 480} duration={32} delay={0} name="WATER BOUT ME" scale={1.0} />
        <DuffyBoat startX={-800} y={window.innerHeight - 450} duration={30} delay={8} name="KNOT ON PORPOISE" scale={1.15} />
        <DuffyBoat startX={-800} y={window.innerHeight - 420} duration={35} delay={16} name="INSTEAD OF THE DOG" scale={1.3} />
      </div>

      <div className="max-w-3xl w-full relative z-20" style={{ animation: 'slide-in 0.6s ease-out' }}>
        {/* Main title card */}
        <div className="bg-white border-6 md:border-8 border-black rounded-2xl md:rounded-3xl p-4 md:p-8 mb-8 shadow-2xl">
          <div className="text-center mb-4 md:mb-8">
            <h1 className="text-5xl sm:text-6xl md:text-7xl text-purple-600 mb-2 md:mb-4" style={{ 
              fontFamily: 'Impact, sans-serif',
              textShadow: '3px 3px 0 #000, -1.5px -1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px 1.5px 0 #000'
            }}>
              DEDOG
            </h1>
            <div className="flex items-center justify-center gap-2 md:gap-4 mb-2 md:mb-4">
              <span className="text-3xl md:text-5xl">🥑</span>
              <span className="text-xl md:text-3xl">VS</span>
              <span className="text-3xl md:text-5xl">🍌</span>
              <span className="text-xl md:text-3xl">+</span>
              <span className="text-3xl md:text-5xl">🐕</span>
            </div>
            <p className="text-lg md:text-2xl text-purple-700" style={{ fontFamily: 'Impact, sans-serif' }}>
              The Avocado & Banana Chronicles
            </p>
            <p className="text-base md:text-xl text-gray-600 mt-1 md:mt-2">Featuring Violet Violator the Unstoppable Lab</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6 max-w-2xl mx-auto">
            <AdventureButton
              onClick={onStartAdventure}
              icon="🥑"
              title="ADVENTURE"
              subtitle="Survive Violet Violator's Love!"
              gradient="from-green-400 to-green-600"
              hoverGradient="from-green-500 to-green-700"
              badge={currentLevel}
            />

            <AdventureButton
              onClick={onStartVersus}
              icon="⚔️"
              title="VERSUS"
              subtitle="2 Player Battle!"
              gradient="from-pink-400 to-pink-600"
              hoverGradient="from-pink-500 to-pink-700"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-6">
            <SmallButton
              onClick={() => setShowStory(true)}
              icon="📖"
              title="THE STORY"
              subtitle="Meet the Cast"
              gradient="from-yellow-400 to-yellow-600"
              hoverGradient="from-yellow-500 to-yellow-700"
            />
            
            <SmallButton
              onClick={() => setShowTutorial(true)}
              icon="🎮"
              title="HOW TO PLAY"
              subtitle="Tutorial & Tips"
              gradient="from-purple-400 to-purple-600"
              hoverGradient="from-purple-500 to-purple-700"
            />

            <SmallButton
              onClick={() => setShowStats(true)}
              icon="📊"
              title="YOUR STATS"
              subtitle="Track Progress"
              gradient="from-orange-400 to-orange-600"
              hoverGradient="from-orange-500 to-orange-700"
            />
          </div>
        </div>
      </div>
      
      {showStory && <StoryPopup onClose={() => setShowStory(false)} />}
      {showTutorial && <Tutorial onClose={() => setShowTutorial(false)} />}
      {showStats && <StatsPanel saveData={saveData} onClose={() => setShowStats(false)} />}
    </div>
  );
}
