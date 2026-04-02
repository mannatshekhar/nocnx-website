export const lightPalette = {
  primary: {
    dark: '#0a2a4a',
    main: '#1565c0',
    light: '#00b4d8',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#f5c518',
    light: '#ffd60a',
    dark: '#e5b800',
    contrastText: '#0a2a4a',
  },
  text: {
    primary: '#0f172a',
    secondary: '#64748b',
    disabled: '#94a3b8',
  },
  background: {
    default: '#fafbfc',
    paper: '#ffffff',
    gray: '#f1f5f9',
  },
  divider: '#e2e8f0',
  common: {
    navy: '#0a2a4a',
    navyLight: '#0d3d6b',
    blue: '#1565c0',
    cyan: '#00b4d8',
    yellow: '#f5c518',
    yellowLight: '#ffd60a',
    white: '#ffffff',
    gray: '#334155',
    grayLight: '#eef2f7',
  },
  gradients: {
    primary: 'linear-gradient(135deg, #1565c0, #00b4d8)',
    primaryDark: 'linear-gradient(135deg, #0a2a4a 0%, #0d3d6b 50%, #1565c0 100%)',
    secondary: 'linear-gradient(135deg, #f5c518, #ffd60a)',
    gold: 'linear-gradient(135deg, #f5c518, #ffd60a)',
  },
  shadows: {
    card: '0 1px 3px rgba(10,42,74,0.08)',
    cardHover: '0 4px 12px rgba(10,42,74,0.1)',
    cardLarge: '0 8px 24px rgba(10,42,74,0.08)',
    button: '0 2px 8px rgba(10,42,74,0.15)',
    buttonHover: '0 4px 12px rgba(10,42,74,0.2)',
  },
  card: {
    bg: '#ffffff',
    border: '#e2e8f0',
    hoverBorder: '#00b4d8',
  },
  overlays: {
    light: 'rgba(255,255,255,0.5)',
    dark: 'rgba(0,0,0,0.5)',
    navyLight: 'rgba(10,42,74,0.95)',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
  },
};

export const lightComponents = {
  MuiCssBaseline: {
    styleOverrides: {
      body: {
        scrollbarColor: '#cbd5e1 #f1f5f9',
        '&::-webkit-scrollbar, & *::-webkit-scrollbar': {
          width: 6,
        },
        '&::-webkit-scrollbar-track, & *::-webkit-scrollbar-track': {
          background: '#f1f5f9',
        },
        '&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb': {
          background: '#cbd5e1',
          borderRadius: 3,
        },
      },
    },
  },
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: '8px',
        textTransform: 'none',
        fontWeight: 600,
        padding: '10px 20px',
      },
      containedPrimary: {
        backgroundColor: '#0a2a4a',
        color: '#ffffff',
        boxShadow: '0 2px 8px rgba(10,42,74,0.15)',
        '&:hover': {
          backgroundColor: '#0d3d6b',
          boxShadow: '0 4px 12px rgba(10,42,74,0.2)',
        },
      },
      containedSecondary: {
        backgroundColor: '#f5c518',
        color: '#0a2a4a',
        boxShadow: '0 2px 8px rgba(245,197,24,0.3)',
        '&:hover': {
          backgroundColor: '#ffd60a',
          boxShadow: '0 4px 12px rgba(245,197,24,0.4)',
        },
      },
      outlinedPrimary: {
        borderColor: '#0a2a4a',
        color: '#0a2a4a',
        '&:hover': {
          backgroundColor: '#0a2a4a',
          color: '#ffffff',
        },
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
          backgroundColor: '#ffffff',
          '& fieldset': {
            borderColor: '#e2e8f0',
          },
          '&:hover fieldset': {
            borderColor: '#00b4d8',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#00b4d8',
          },
        },
        '& .MuiInputLabel-root': {
          color: '#64748b',
        },
        '& .MuiOutlinedInput-input': {
          color: '#1e293b',
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(10,42,74,0.08)',
        border: '1px solid #e2e8f0',
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: '12px',
      },
    },
  },
};
