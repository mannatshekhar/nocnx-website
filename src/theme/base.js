export const base = {
  typography: {
    fontFamily: "'Open Sans', sans-serif",
    h1: {
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: 900,
      letterSpacing: '-1.5px',
    },
    h2: {
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: 900,
      letterSpacing: '-1.2px',
    },
    h3: {
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: 800,
    },
    h4: {
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: 800,
    },
    h5: {
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: 700,
    },
    h6: {
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: 700,
    },
    button: {
      fontFamily: "'Montserrat', sans-serif",
      fontWeight: 700,
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '12px 28px',
          fontSize: '14px',
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {},
      },
    },
  },
};
