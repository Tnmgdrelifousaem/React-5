import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../store/themeSlice';
import { styled } from '@mui/material/styles';
import { Switch, FormControlLabel, Box } from '@mui/material';

const ThemeContainer = styled(Box)(({ theme }) => ({
  position: 'fixed',
  top: 20,
  right: 20,
  zIndex: 1000,
  padding: '10px',
  borderRadius: '8px',
  backgroundColor: theme.palette.background.paper,
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
}));

function ThemeToggle() {
  const dispatch = useDispatch();
  const isDarkTheme = useSelector((state) => state.theme.isDarkTheme);

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <ThemeContainer>
      <FormControlLabel
        control={
          <Switch
            checked={isDarkTheme}
            onChange={handleThemeToggle}
            color="primary"
          />
        }
        label={isDarkTheme ? 'Тёмная тема' : 'Светлая тема'}
      />
    </ThemeContainer>
  );
}

export default ThemeToggle;