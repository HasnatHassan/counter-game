import React, { useState, useEffect } from 'react';
import { Box, useTheme } from '@mui/material';
import type { CellValue } from '../types/game';

interface GameCellProps {
  value: CellValue;
  onClick: () => void;
  isClickable: boolean;
}

const GameCell: React.FC<GameCellProps> = ({ 
  value, 
  onClick, 
  isClickable
}) => {
  const theme = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);
  const [previousValue, setPreviousValue] = useState<CellValue>(null);

  useEffect(() => {
    if (value && !previousValue) {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 300);
    }
    setPreviousValue(value);
  }, [value, previousValue]);

  const getPieceColor = (): string => {
    if (value === 'red') return '#d32f2f';
    if (value === 'black') return '#424242';
    return 'transparent';
  };

  return (
    <Box
      onClick={onClick}
      sx={{
        width: '100%',
        height: '100%',
        backgroundColor: '#ffffff',
        border: { xs: `1px solid ${theme.palette.primary.main}`, sm: `1px solid ${theme.palette.primary.main}` },
        borderRadius: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: isClickable ? 'pointer' : 'default',
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: '40px', sm: '60px', md: '80px' },
        '&:hover': {
          backgroundColor: isClickable ? '#f8f8f8' : '#ffffff',
          borderColor: isClickable ? theme.palette.primary.dark : theme.palette.primary.main,
        },
      }}
    >
      {!value && (
        <Box
          sx={{
            width: '35%',
            height: '35%',
            backgroundColor: '#e0e0e0',
            borderRadius: 1,
            opacity: 0.3,
          }}
        />
      )}
      
      {value && (
        <Box
          sx={{
            width: '45%',
            height: '45%',
            backgroundColor: getPieceColor(),
            borderRadius: 1,
            border: '1px solid #fff',
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)',
            animation: isAnimating ? 'dropIn 0.3s ease-out' : 'none',
            '@keyframes dropIn': {
              '0%': {
                transform: 'translateY(-100%)',
                opacity: 0,
              },
              '100%': {
                transform: 'translateY(0)',
                opacity: 1,
              },
            },
          }}
        />
      )}
    </Box>
  );
};

export default GameCell;