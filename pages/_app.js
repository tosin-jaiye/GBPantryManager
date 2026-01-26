import React, { useEffect, useState } from 'react';
import '../styles/globals.css';
import { getAuth, setPersistence, browserLocalPersistence, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

// Create custom MUI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#2196f3',      // Blue from Pantry page
      dark: '#0d47a1',      // Dark blue for emphasis
      light: '#64b5f6',     // Light blue for hover states
    },
    secondary: {
      main: '#4caf50',      // Green for success/add actions
      dark: '#388e3c',
      light: '#81c784',
    },
    error: {
      main: '#dc3545',      // Red for delete/signout
      dark: '#c82333',
    },
    warning: {
      main: '#ff9800',      // Orange for expiry warnings
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
      '@media (max-width:600px)': {
        fontSize: '2rem',
      },
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 500,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 500,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',  // Don't uppercase buttons
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          transition: 'all 0.3s ease',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
    },
  },
});

function MyApp({ Component, pageProps }) {
  const [isAuthLoaded, setIsAuthLoaded] = useState(false);

  useEffect(() => {
    // Only run auth setup on client-side
    if (typeof window === 'undefined' || !auth) {
      setIsAuthLoaded(true);
      return;
    }

    // Set auth persistence to local storage
    setPersistence(auth, browserLocalPersistence)
      .then(() => {
        // Set up auth state change listener
        const unsubscribe = onAuthStateChanged(auth, (user) => {
          if (user) {
            console.log('User is signed in:', user);
          } else {
            console.log('User is signed out');
          }
          setIsAuthLoaded(true); // Authentication state is loaded
        });

        // Clean up listener on component unmount
        return () => unsubscribe();
      })
      .catch((error) => {
        console.error('Error setting auth persistence:', error);
        setIsAuthLoaded(true); // Still mark as loaded even if persistence fails
      });
  }, []);

  // Show a loading screen with MUI spinner until authentication state is loaded
  if (!isAuthLoaded) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="100vh"
          bgcolor="background.default"
        >
          <CircularProgress size={60} />
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

export default MyApp;
