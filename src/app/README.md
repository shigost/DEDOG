# DEDOG 🥑🐕🍌

An Adventure Time-style game featuring Abogado Avocado (an avocado lawyer avoiding dogs) and Alyssa Banana (who loves dogs and wants to help them).

![Game Status](https://img.shields.io/badge/status-active-brightgreen)
![Built with React](https://img.shields.io/badge/built%20with-React-61dafb)
![Styled with Tailwind](https://img.shields.io/badge/styled%20with-Tailwind-38bdf8)

## 🎮 About The Game

**DEDOG** is a whimsical platformer where you can:
- Play as Abogado Avocado trying to avoid the affectionate Violet Violator (a black lab who loves him)
- Navigate through procedurally generated levels with increasing difficulty
- Experience three unique environments: Grassland, Beach, and Orange County Office
- Compete in 2-player versus mode where one player helps Violet catch Abogado!

### Main Characters
- **🥑 Abogado Avocado** - A lawyer who just wants a dog-free space
- **🍌 Alyssa Banana** - Loves dogs and wants to help Violet Violator reach Abogado
- **🐕 Violet Violator** - A black lab with boundless love for Abogado
- **🐈 Kitty Kookamonga** - A black cat with 5 different expressions and full animations

## ✨ Features

### Game Modes
1. **Adventure Mode** - Single-player with:
   - Procedurally generated levels
   - Save progress system
   - Multiple environment themes
   - Achievement system
   - Combo mechanics

2. **Versus Mode** - 2-player local multiplayer where:
   - Player 1 controls Abogado (trying to avoid Violet)
   - Player 2 controls Alyssa (helping Violet catch Abogado)

### Environments

#### 🌳 Grassland (Default)
- Large animated trees (2.5x scale)
- Colorful bushes with berries
- Rolling green hills
- Grass tufts and rocks

#### 🏖️ Beach (Every 3rd Level)
- Massive palm trees
- Ocean waves
- Sand dunes
- Seashells scattered around
- Sandy terrain

#### 🏢 Orange County Office (Every 5th Level)
- Multi-story office buildings
- "Orange County Law" signage
- Traffic cones
- Decorative fences
- Urban pavement

### Gameplay Mechanics
- **Jumping Platforms** - Now positioned lower for strategic jumping
- **Barriers** - Build barriers or encounter pre-placed obstacles
- **Laptop Power** - Ignore Violet for 4 seconds while "working"
- **Wag Attacks** - Avoid Violet's enthusiastic tail wags!
- **Screen Shake** - Dramatic visual feedback
- **Particle Effects** - Hearts, stars, dust, and more

## 🎨 Art Style

Inspired by **Adventure Time**:
- Bright, whimsical pastels
- Rounded shapes with thick black outlines
- Bold, eye-catching colors
- Playful animations
- NOT emoji-style - full custom-designed graphics

## 🎯 Controls

### Adventure Mode
- **←/→ or A/D** - Move
- **SPACE or W** - Jump
- **B** - Build barrier (5 available)
- **L** - Use laptop to ignore Violet
- **ESC** - Pause

### Versus Mode
**Player 1 (Abogado):**
- **A/D** - Move
- **W** - Jump
- **S** - Build barrier
- **Q** - Use laptop

**Player 2 (Alyssa):**
- **←/→** - Move
- **↑** - Jump
- **↓** - Deploy power-up
- **SHIFT** - Call Violet

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/shigost/DEDOG.git
cd DEDOG

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🛠️ Tech Stack

- **React** + TypeScript
- **Tailwind CSS** v4.0
- **Motion** (formerly Framer Motion)
- **Lucide Icons**
- **Recharts** (for statistics)

## 📁 Project Structure

```
DEDOG/
├── components/
│   ├── Character.tsx       # Player characters
│   ├── Violet.tsx          # Violet Violator AI
│   ├── Kitty.tsx           # Kitty Kookamonga
│   ├── Environment.tsx     # All environment components
│   ├── GameAdventure.tsx   # Adventure mode
│   ├── GameVersus.tsx      # Versus mode
│   └── MainMenu.tsx        # Start screen
├── utils/
│   ├── levelGenerator.ts   # Procedural level generation
│   └── saveSystem.ts       # Progress saving
└── styles/
    └── globals.css         # Global styling
```

## 🎯 Roadmap

- [x] Basic game mechanics
- [x] Character designs
- [x] Multiple environments
- [x] Save system
- [x] Versus mode
- [ ] More environment themes
- [ ] Additional power-ups
- [ ] Sound effects and music
- [ ] Mobile controls

## 📝 Recent Updates

### Latest Changes (See CHANGELOG.md)
- ✨ Made background plants 2.5x larger
- ✨ Lowered floating platforms to be jumpable
- ✨ Added Beach environment theme
- ✨ Added Orange County Office theme
- ✨ Barriers now appear as level obstacles
- ✨ Theme-based sky gradients
- ✨ Improved environmental variety

## 🤝 Contributing

This is a personal project built in Figma Make! Feel free to fork and create your own versions.

## 📄 License

See LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by **Adventure Time** art style
- Built with **Figma Make**
- Character concepts by the DEDOG team

---

Made with ❤️ and lots of wag attacks!

**Repository:** https://github.com/shigost/DEDOG.git
