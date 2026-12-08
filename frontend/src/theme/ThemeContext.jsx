import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

const ColorModeContext = createContext();
export const useColorMode = () => useContext(ColorModeContext);

export function AppThemeProvider({ children }) {
  const [mode, setMode] = useState(localStorage.getItem('mode') || 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  const value = useMemo(() => ({
    mode,
    toggleMode: () => setMode((current) => {
      const next = current === 'light' ? 'dark' : 'light';
      localStorage.setItem('mode', next);
      return next;
    }),
  }), [mode]);

  const theme = useMemo(() => {
    const isDark = mode === 'dark';

    return createTheme({
      palette: {
        mode,
        primary: {
          main: isDark ? '#86efac' : '#166534',
          contrastText: isDark ? '#102016' : '#ffffff',
        },
        secondary: {
          main: isDark ? '#67e8d0' : '#0f766e',
        },
        success: {
          main: isDark ? '#4ade80' : '#15803d',
        },
        error: {
          main: isDark ? '#fca5a5' : '#b91c1c',
        },
        warning: {
          main: isDark ? '#fcd34d' : '#a16207',
        },
        background: {
          default: isDark ? '#101713' : '#f4f7f4',
          paper: isDark ? '#19231d' : '#ffffff',
        },
        text: {
          primary: isDark ? '#edf5ee' : '#18251c',
          secondary: isDark ? '#b5c5b8' : '#526357',
        },
        divider: isDark ? 'rgba(220,240,224,.12)' : 'rgba(24,55,33,.10)',
        action: {
          hover: isDark ? 'rgba(134,239,172,.08)' : 'rgba(22,101,52,.055)',
        },
      },
      shape: { borderRadius: 14 },
      typography: {
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        h4: { fontWeight: 850, letterSpacing: '-0.045em', lineHeight: 1.12 },
        h5: { fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.2 },
        h6: { fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.25 },
        button: { fontWeight: 700, letterSpacing: '0.005em', textTransform: 'none' },
        body1: { lineHeight: 1.65 },
        body2: { lineHeight: 1.55 },
      },
      components: {
        MuiCssBaseline: {
          styleOverrides: {
            'html, body, #root': { minWidth: 320, minHeight: '100%' },
            body: {
              margin: 0,
              backgroundImage: isDark
                ? 'none'
                : 'radial-gradient(ellipse at 92% 0%, rgba(134,239,172,.10), transparent 32rem)',
            },
            '*:focus-visible': {
              outline: `3px solid ${isDark ? '#86efac' : '#0f766e'}`,
              outlineOffset: 3,
            },
          },
        },
        MuiAppBar: {
          styleOverrides: {
            root: { backgroundImage: 'none' },
          },
        },
        MuiButton: {
          styleOverrides: {
            root: { borderRadius: 10, minHeight: 40 },
            contained: { boxShadow: 'none' },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              backgroundImage: 'none',
              boxShadow: isDark
                ? '0 12px 32px rgba(0,0,0,.16)'
                : '0 12px 32px rgba(27,55,34,.055)',
            },
          },
        },
        MuiPaper: {
          styleOverrides: {
            root: { backgroundImage: 'none' },
          },
        },
        MuiOutlinedInput: {
          styleOverrides: { root: { borderRadius: 10 } },
        },
        MuiLinearProgress: {
          styleOverrides: { root: { borderRadius: 99, backgroundColor: isDark ? '#26372d' : '#e8eee9' } },
        },
      },
    });
  }, [mode]);

  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}