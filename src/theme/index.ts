import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#FF007F', // Fuchsia / Magenta vibrante
    },
    secondary: {
      main: '#7D00FF', // Morado eléctrico
    },
    background: {
      default: '#0A0A0A', // Negro profundo
      paper: '#121212', // Ligeramente más claro para tarjetas
    },
  },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
    },
    h2: {
      fontWeight: 700,
    },
    h3: {
      fontWeight: 700,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none', // Estilo más moderno sin todo en mayúsculas
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          padding: '10px 24px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none', // Evitar el overlay por defecto de MUI en modo oscuro
        },
      },
    },
  },
});

export default theme;
