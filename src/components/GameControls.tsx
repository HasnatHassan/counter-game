import React from 'react';
import { Box, Button, Switch, FormControlLabel, Typography } from '@mui/material';
import type { ThemeMode } from '../theme/theme';

interface GameControlsProps {
  onReset: () => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
}

const GameControls: React.FC<GameControlsProps> = ({ 
  onReset, 
  themeMode, 
  onThemeChange 
}) => {
  return (
    <Box sx={{ textAlign: 'center', mt: 3 }}>
      <Button
        variant="contained"
        size="large"
        onClick={onReset}
        sx={{
          mb: 2,
          px: 4,
          py: 1.5,
          fontSize: '1.1rem',
          fontWeight: 600,
        }}
      >
        Reset Board
      </Button>
      
      <Box sx={{ mt: 2 }}>
        <FormControlLabel
          control={
            <Switch
              checked={themeMode === 'green'}
              onChange={(e) => onThemeChange(e.target.checked ? 'green' : 'purple')}
              color="primary"
            />
          }
          label={
            <Typography variant="body2" sx={{ ml: 1 }}>
              Theme: {themeMode === 'purple' ? 'Purple' : 'Green'}
            </Typography>
          }
        />
      </Box>
    </Box>
  );
};

export default GameControls;