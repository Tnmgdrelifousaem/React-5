import React from 'react';
import { useSelector } from 'react-redux';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import ThemeToggle from './components/ThemeToggle';
import ThemeDemo from './components/ThemeDemo';

function App() {
  const isDarkTheme = useSelector((state) => state.theme.isDarkTheme);

  const theme = createTheme({
    palette: {
      mode: isDarkTheme ? 'dark' : 'light',
      primary: {
        main: isDarkTheme ? '#90caf9' : '#1976d2',
      },
      secondary: {
        main: isDarkTheme ? '#f48fb1' : '#dc004e',
      },
      background: {
        default: isDarkTheme ? '#121212' : '#f5f5f5',
        paper: isDarkTheme ? '#1e1e1e' : '#ffffff',
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        <ThemeToggle />
        <ThemeDemo />
      </div>
    </ThemeProvider>
  );
}

export default App;