import React, { useState, useCallback } from 'react';
import { Box, Container } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import type { GameState } from '../types/game';
import type { ThemeMode } from '../theme/theme';
import { createGameTheme } from '../theme/theme';
import { 
  createEmptyBoard, 
  getNextPlayer, 
  isValidMove, 
  makeMove, 
  getGameStatus 
} from '../utils/gameLogic';
import GameHeader from './GameHeader';
import GameBoard from './GameBoard';
import GameControls from './GameControls';

const ConnectFourGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: createEmptyBoard(),
    currentPlayer: 'red',
    status: 'playing',
    winner: null,
  });

  const [themeMode, setThemeMode] = useState<ThemeMode>('purple');

  const handleCellClick = useCallback((col: number) => {
    if (gameState.status !== 'playing' || !isValidMove(gameState.board, col)) {
      return;
    }

    const newBoard = makeMove(gameState.board, col, gameState.currentPlayer);
    const status = getGameStatus(newBoard);
    const winner = status === 'won' ? gameState.currentPlayer : null;

    setGameState({
      board: newBoard,
      currentPlayer: getNextPlayer(gameState.currentPlayer),
      status,
      winner,
    });
  }, [gameState]);

  const handleReset = useCallback(() => {
    setGameState({
      board: createEmptyBoard(),
      currentPlayer: 'red',
      status: 'playing',
      winner: null,
    });
  }, []);

  const handleThemeChange = useCallback((mode: ThemeMode) => {
    setThemeMode(mode);
  }, []);

  const theme = createGameTheme(themeMode);

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            py: { xs: 2, sm: 3, md: 4 },
            gap: { xs: 2, sm: 3, md: 4 },
          }}
        >
          <GameHeader
            currentPlayer={gameState.currentPlayer}
            gameStatus={gameState.status}
            winner={gameState.winner}
          />
          
          <GameBoard
            board={gameState.board}
            onCellClick={handleCellClick}
            gameStatus={gameState.status}
            currentPlayer={gameState.currentPlayer}
          />
          
          <GameControls
            onReset={handleReset}
            themeMode={themeMode}
            onThemeChange={handleThemeChange}
          />
        </Box>
      </Container>
    </ThemeProvider>
  );
};

export default ConnectFourGame;