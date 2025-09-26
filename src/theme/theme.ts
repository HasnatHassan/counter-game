import { createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

export type ThemeMode = 'purple' | 'green';

export const createGameTheme = (mode: ThemeMode): Theme => {
  const baseTheme = {
    purple: {
      primary: {
        main: '#8e7cc3',
        light: '#b19cd9',
        dark: '#6b5b95',
      },
      secondary: {
        main: '#d5a6bd',
        light: '#e6c7d6',
        dark: '#c285a4',
      },
    },
    green: {
      primary: {
        main: '#7fb069',
        light: '#9bc47e',
        dark: '#6a9a5a',
      },
      secondary: {
        main: '#a8c09a',
        light: '#c4d4b8',
        dark: '#8ca67c',
      },
    },
  };

  return createTheme({
    palette: {
      mode: 'light',
      primary: baseTheme[mode].primary,
      secondary: baseTheme[mode].secondary,
      background: {
        default: '#fafafa',
        paper: '#ffffff',
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontSize: '2.5rem',
        fontWeight: 600,
        textAlign: 'center',
      },
      h2: {
        fontSize: '1.5rem',
        fontWeight: 500,
        textAlign: 'center',
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            textTransform: 'none',
            fontWeight: 600,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
        },
      },
    },
  });
};