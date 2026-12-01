import { AppBar, Toolbar, Typography, IconButton, Container, Box } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useColorMode } from './theme/ThemeContext';

export default function App() {
  const { mode, toggleMode } = useColorMode();

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Finanzas Personales
          </Typography>
          <IconButton color="inherit" onClick={toggleMode} aria-label="Cambiar tema">
            {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Box>
          <Typography variant="h5">
            Modo actual: {mode === 'dark' ? 'oscuro' : 'claro'}
          </Typography>
        </Box>
      </Container>
    </>
  );
}