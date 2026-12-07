import { Outlet, Link as RouterLink, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, IconButton, Box, Container } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useColorMode } from '../../theme/ThemeContext';
import { useAuth } from '../../features/auth/hooks/useAuth';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/transactions', label: 'Transacciones' },
  { to: '/categories', label: 'Categorías' },
  { to: '/profile', label: 'Perfil' },
];

export default function Layout() {
  const { mode, toggleMode } = useColorMode();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Finanzas Personales
          </Typography>
          <IconButton color="inherit" onClick={toggleMode} aria-label="Cambiar tema">
            {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
          <Button color="inherit" onClick={handleLogout}>
            Salir
          </Button>
        </Toolbar>
        <Box component="nav" aria-label="Navegación principal" sx={{ display: 'flex', overflowX: 'auto', px: 1 }}>
          {links.map((l) => (
            <Button key={l.to} color="inherit" component={RouterLink} to={l.to}>
              {l.label}
            </Button>
          ))}
        </Box>
      </AppBar>

      <Container component="main" sx={{ mt: 3, mb: 4 }}>
        <Outlet />
      </Container>
    </>
  );
}