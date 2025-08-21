import React from 'react';
import { useSelector } from 'react-redux';
import { 
  Box, 
  Paper, 
  Typography, 
  Button, 
  Card, 
  CardContent,
  AppBar,
  Toolbar
} from '@mui/material';

function ThemeDemo() {
  const isDarkTheme = useSelector((state) => state.theme.isDarkTheme);

  return (
    <Box sx={{ padding: 3 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Демонстрация темы
          </Typography>
          <Typography variant="body2">
            Текущая тема: {isDarkTheme ? 'Тёмная' : 'Светлая'}
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Paper sx={{ padding: 3 }}>
          <Typography variant="h4" gutterBottom>
            Добро пожаловать в наше приложение!
          </Typography>
          <Typography variant="body1" paragraph>
            Это демонстрационная страница для показа работы переключения тем.
            Попробуйте переключить тему с помощью переключателя в правом верхнем углу.
          </Typography>
        </Paper>

        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Card sx={{ minWidth: 275 }}>
            <CardContent>
              <Typography variant="h5" component="div" gutterBottom>
                Карточка 1
              </Typography>
              <Typography variant="body2">
                Это пример карточки с контентом. Тема влияет на цвета и внешний вид всех элементов.
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ minWidth: 275 }}>
            <CardContent>
              <Typography variant="h5" component="div" gutterBottom>
                Карточка 2
              </Typography>
              <Typography variant="body2">
                Еще одна карточка для демонстрации. Обратите внимание на изменение цветов при переключении темы.
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="contained" color="primary">
            Основная кнопка
          </Button>
          <Button variant="outlined" color="secondary">
            Вторичная кнопка
          </Button>
          <Button variant="text">
            Текстовая кнопка
          </Button>
        </Box>

        <Paper sx={{ padding: 2, backgroundColor: 'info.main', color: 'info.contrastText' }}>
          <Typography variant="h6">Информационная панель</Typography>
          <Typography variant="body2">
            Эта панель использует цвет info из темы. Цвета автоматически адаптируются под выбранную тему.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}

export default ThemeDemo;