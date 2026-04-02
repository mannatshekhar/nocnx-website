export const darkPalette = {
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
    primary: '#f1f5f9',
    secondary: '#94a3b8',
    disabled: '#64748b',
  },
  background: {
    default: '#0b1120',
    paper: '#111827',
    gray: '#1e293b',
  },
  divider: '#334155',
  action: {
    hover: 'rgba(255,255,255,0.05)',
    selected: 'rgba(255,255,255,0.1)',
  },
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
    card: '0 1px 3px rgba(0,0,0,0.3)',
    cardHover: '0 4px 12px rgba(0,0,0,0.4)',
    cardLarge: '0 8px 24px rgba(0,0,0,0.35)',
    button: '0 2px 8px rgba(0,180,216,0.25)',
    buttonHover: '0 4px 12px rgba(0,180,216,0.35)',
  },
  overlays: {
    light: 'rgba(255,255,255,0.5)',
    dark: 'rgba(0,0,0,0.5)',
    navyLight: 'rgba(10,42,74,0.95)',
  },
  card: {
    bg: '#1e293b',
    border: '#334155',
    borderHover: '#00b4d8',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
  },
};

export const darkComponents = {
  MuiCssBaseline: {
    styleOverrides: {
      body: {
        scrollbarColor: '#334155 #0b1120',
        '&::-webkit-scrollbar, & *::-webkit-scrollbar': {
          width: 6,
        },
        '&::-webkit-scrollbar-track, & *::-webkit-scrollbar-track': {
          background: '#0b1120',
        },
        '&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb': {
          background: '#334155',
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
        backgroundColor: '#00b4d8',
        color: '#0a2a4a',
        boxShadow: '0 2px 8px rgba(0,180,216,0.25)',
        '&:hover': {
          backgroundColor: '#26c6da',
          boxShadow: '0 4px 12px rgba(0,180,216,0.35)',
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
        borderColor: '#00b4d8',
        color: '#00b4d8',
        '&:hover': {
          backgroundColor: 'rgba(0,180,216,0.1)',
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
          backgroundColor: '#1e293b',
          '& fieldset': {
            borderColor: '#475569',
          },
          '&:hover fieldset': {
            borderColor: '#00b4d8',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#00b4d8',
          },
        },
        '& .MuiInputLabel-root': {
          color: '#94a3b8',
        },
        '& .MuiOutlinedInput-input': {
          color: '#f1f5f9',
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: '#00b4d8',
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        border: '1px solid #334155',
        backgroundColor: '#1e293b',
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
