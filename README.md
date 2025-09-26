# Connect Four Game (4×4)

A modern Connect Four game built with React, TypeScript, and Material-UI featuring a compact 4×4 board.

## Features

- **Two-player gameplay**: Red and Black players alternate turns
- **Smart piece placement**: Pieces automatically drop to the lowest available cell
- **Win detection**: Detects four-in-a-row wins (horizontal, vertical, diagonal)
- **Compact 4×4 board**: Faster gameplay with strategic depth
- **Theme switching**: Toggle between purple and green color themes
- **Full-width responsive design**: Board takes up almost full screen width and adapts perfectly to all screen sizes
- **Reset functionality**: Start a new game at any time
- **Minimal UI**: Clean, centered design with cursor-controlled preview disc
- **Smooth Animations**: Pieces drop with smooth animations
- **Visual Feedback**: Preview disc follows mouse and snaps to column centers

## Game Rules

1. Players take turns dropping colored pieces into columns
2. Pieces fall to the lowest available position in the selected column
3. First player to get four pieces in a row (horizontally, vertically, or diagonally) wins
4. If the board fills up without a winner, the game is a draw
5. **4×4 Board**: Compact 16-cell board for quicker games

## Technology Stack

- **React 18** with TypeScript for type safety
- **Material-UI (MUI)** for modern, responsive components
- **Vite** for fast development and building

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # React components
│   ├── ConnectFourGame.tsx  # Main game component
│   ├── GameBoard.tsx        # Game board display
│   ├── GameCell.tsx         # Individual cell component
│   ├── GameHeader.tsx       # Game title and status
│   └── GameControls.tsx     # Reset button and theme toggle
├── types/               # TypeScript type definitions
│   └── game.ts
├── utils/               # Game logic utilities
│   └── gameLogic.ts
├── theme/               # MUI theme configuration
│   └── theme.ts
└── App.tsx              # Main app component
```

## Key Features Implementation

### Type Safety
- Strong TypeScript usage with proper interfaces
- Comprehensive type definitions for game state

### Responsive Design
- Mobile-first approach with responsive breakpoints
- Board scales appropriately on different screen sizes
- Centered layout that adapts to viewport changes

### Game Logic
- Efficient win detection algorithm
- Proper state management with React hooks
- Immutable state updates for predictable behavior
