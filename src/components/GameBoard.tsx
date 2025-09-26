import React from 'react';
import { Box } from '@mui/material';
import type { Board, Player } from '../types/game';
import GameCell from './GameCell';

interface GameBoardProps {
  board: Board;
  onCellClick: (col: number) => void;
  gameStatus: string;
  currentPlayer: Player;
}

const GameBoard: React.FC<GameBoardProps> = ({ 
  board, 
  onCellClick, 
  gameStatus,
  currentPlayer
}) => {
  const isGameOver = gameStatus !== 'playing';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          width: { xs: '90vw', sm: '85vw', md: '80vw', lg: '70vw', xl: '60vw' },
          maxWidth: { xs: '400px', sm: '500px', md: '600px', lg: '700px', xl: '800px' },
          justifyContent: 'center',
        }}
      >
        {Array.from({ length: 4 }, (_, colIndex) => (
          <Box
            key={colIndex}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: { xs: '40px', sm: '50px', md: '60px' },
            }}
          >
            <Box
              sx={{
                width: { xs: '30px', sm: '35px', md: '40px' },
                height: { xs: '30px', sm: '35px', md: '40px' },
                borderRadius: '50%',
                backgroundColor: currentPlayer === 'red' ? '#d32f2f' : '#424242',
                border: '2px solid #fff',
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                opacity: isGameOver ? 0.3 : 1,
                transition: 'opacity 0.2s ease',
              }}
            />
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridTemplateRows: 'repeat(4, 1fr)',
          width: { xs: '90vw', sm: '85vw', md: '80vw', lg: '70vw', xl: '60vw' },
          maxWidth: { xs: '400px', sm: '500px', md: '600px', lg: '700px', xl: '800px' },
          height: { xs: '200px', sm: '250px', md: '300px', lg: '350px', xl: '400px' },
          position: 'relative',
        }}
      >
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <GameCell
              key={`${rowIndex}-${colIndex}`}
              value={cell}
              onClick={() => !isGameOver && onCellClick(colIndex)}
              isClickable={!isGameOver}
            />
          ))
        )}
      </Box>
    </Box>
  );
};

export default GameBoard;