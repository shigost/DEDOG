# GitHub Setup Guide for DEDOG

## Repository Information
- Repository URL: https://github.com/shigost/DEDOG.git

## Project Structure

```
DEDOG/
├── App.tsx                  # Main application entry point
├── components/              # All React components
│   ├── Character.tsx        # Abogado Avocado & Alyssa Banana
│   ├── Violet.tsx          # Violet Violator (black lab)
│   ├── Kitty.tsx           # Kitty Kookamonga (black cat)
│   ├── Environment.tsx     # All environment components (trees, beach, office)
│   ├── GameAdventure.tsx   # Single-player adventure mode
│   ├── GameVersus.tsx      # 2-player versus mode
│   ├── MainMenu.tsx        # Start screen with mushroom houses
│   └── ...                 # Other game components
├── utils/
│   ├── levelGenerator.ts   # Procedural level generation with themes
│   └── saveSystem.ts       # Save progress functionality
├── styles/
│   └── globals.css         # Adventure Time-inspired styling
└── guidelines/
    └── Guidelines.md       # Game design documentation
```

## Game Features

### Characters
- **Abogado Avocado** 🥑 - Lawyer who wants to avoid dogs
- **Alyssa Banana** 🍌 - Loves dogs and helps them
- **Violet Violator** 🐕 - Black lab who loves Abogado
- **Kitty Kookamonga** 🐈 - Black cat with 5 expressions and animations

### Game Modes
1. **Adventure Mode** - Single-player with procedurally generated levels and save progress
2. **Versus Mode** - 2-player: one controls Abogado (avoiding), one controls Alyssa (helping)

### Environments (Rotating Themes)
1. **Grassland** - Green hills, large trees, bushes (default)
2. **Beach** 🏖️ - Palm trees, waves, sand, seashells (every 3rd level)
3. **Orange County Office** 🏢 - Buildings, traffic cones, pavement (every 5th level)

### Art Style
- Adventure Time-inspired pastels
- Rounded shapes with thick black outlines
- Bold, whimsical colors
- Playful animations
- NOT emoji-style - full eye-catching designs

## Controls

### Adventure Mode (Abogado)
- `←/→` or `A/D` - Move left/right
- `SPACE` or `W` - Jump
- `B` - Build barrier
- `L` - Use laptop (ignore Violet for 4 seconds)
- `ESC` - Pause

### Versus Mode
**Player 1 (Abogado):**
- `A/D` - Move
- `W` - Jump
- `S` - Build barrier
- `Q` - Use laptop

**Player 2 (Alyssa):**
- `←/→` - Move
- `↑` - Jump
- `↓` - Deploy power-up
- `SHIFT` - Call Violet

## Installation & Running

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

## Technologies Used
- React + TypeScript
- Tailwind CSS v4.0
- Motion (Framer Motion)
- Lucide Icons
- Recharts (for stats)

## Contributing
This is a personal project, but feel free to fork and create your own versions!

## License
See repository for license information.

---

Made with ❤️ in Figma Make
