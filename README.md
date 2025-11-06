# Block Blast - Adventure Master

A modern puzzle game built with React, TypeScript, and Next.js. Clear lines and columns by strategically placing colorful polyomino pieces.

## Features

- **10x10 Puzzle Grid**: Classic puzzle mechanics with modern twist
- **Drag-and-Drop Gameplay**: Intuitive piece placement with visual feedback
- **Smart Scoring System**:
  - +1 point per cell placed
  - +10 points per cleared line
  - Combo bonuses for multiple simultaneous clears
  - Streak bonuses for consecutive clears
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Sound & Haptic Feedback**: Optional audio and vibration effects
- **High Score Tracking**: LocalStorage persistence
- **Keyboard Accessibility**: 
  - Space to pause
  - Number keys (1-3) to select pieces
  - Full keyboard navigation support

## Gameplay

1. Three random pieces appear in the piece bag at the bottom
2. Drag a piece onto the 10x10 grid to place it
3. When a row or column is completely filled, it clears automatically
4. Game ends when no valid moves remain
5. Clear multiple lines at once for bonus points
6. Build streaks of consecutive clears for extra points

## Controls

- **Mouse/Touch**: Click and drag pieces to the board
- **Space**: Pause/Resume game
- **1-3 Keys**: Select piece 1, 2, or 3
- **Escape**: Pause game
- **Sound Icon**: Toggle audio (top right)

## Piece Types

The game uses various Tetris-style pieces:
- Single block (1 cell)
- Dominoes (2 cells)
- Trominoes (3 cells)
- Tetrominoes (4 cells)

Smaller pieces are prioritized when the board gets crowded, keeping gameplay balanced.

## Technical Stack

- **Frontend**: React 19, TypeScript
- **State Management**: Zustand
- **Styling**: Tailwind CSS v4
- **Game Engine**: Pure TypeScript
- **Storage**: Browser LocalStorage
- **Audio**: Web Audio API

## Performance

- 60 FPS gameplay on standard devices
- Optimized rendering with memoization
- Efficient collision detection
- CSS transforms for smooth animations
- Debounced mouse events

## Accessibility

- High contrast colors
- Semantic HTML
- ARIA labels for screen readers
- Keyboard-only navigation support
- Color-blind friendly palette options

## Development

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production build
npm start
\`\`\`

Visit http://localhost:3000 to play!

## Future Features

- Daily challenges
- Online leaderboards
- Multiple themes
- Sound track BGM
- Tournament modes
- Achievements and badges
