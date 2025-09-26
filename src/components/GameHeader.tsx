import React from 'react';
import { Typography, Box, Chip } from '@mui/material';
import type { Player, GameStatus } from '../types/game';

interface GameHeaderProps {
  currentPlayer: Player;
  gameStatus: GameStatus;
  winner: Player | null;
}

const GameHeader: React.FC<GameHeaderProps> = ({ 
  currentPlayer, 
  gameStatus, 
  winner 
}) => {
  const getStatusMessage = (): string => {
    if (gameStatus === 'won') {
      return `${winner === 'red' ? 'Red' : 'Black'} Player Wins!`;
    }
    if (gameStatus === 'draw') {
      return "It's a Draw!";
    }
    return `${currentPlayer === 'red' ? 'Red' : 'Black'} Player's Turn`;
  };

  const getStatusColor = (): 'error' | 'default' | 'success' => {
    if (gameStatus === 'won') return 'success';
    if (gameStatus === 'draw') return 'error';
    return 'default';
  };

  return (
    <Box sx={{ textAlign: 'center', mb: 3 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Connect Four (4×4)!
      </Typography>
      <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>
        Get four of the same color in a row to win!
      </Typography>
      
      <Chip
        label={getStatusMessage()}
        color={getStatusColor()}
        variant={gameStatus === 'playing' ? 'outlined' : 'filled'}
        sx={{
          fontSize: '1.1rem',
          fontWeight: 600,
          px: 2,
          py: 1,
        }}
      />
    </Box>
  );
};

export default GameHeader;