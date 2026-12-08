import { Outlet, Link as RouterLink, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, IconButton, Box, Container, Stack } from '@mui/material';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { useColorMode } from '../../theme/ThemeContext';
import { useAuth } from '../../features/auth/hooks/useAuth';

const links = [
  { to: '/dashboard', label: 'Dashboard' },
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
    navigate('/');
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'background.paper',
          color: 'text.primary',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 62, sm: 68 }, px: { xs: 1.5, sm: 3 }, width: '100%', maxWidth: 1240, mx: 'auto' }}>
          <Button
            component={RouterLink}
            to="/"
            color="inherit"
            startIcon={<AccountBalanceWalletRoundedIcon />}
            sx={{ flexGrow: 1, justifyContent: 'flex-start', px: 0, fontWeight: 850, letterSpacing: '-0.035em', fontSize: '1rem' }}
          >
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Finanzas Personales</Box>
          </Button>

          <IconButton component={RouterLink} to="/" aria-label="Ir al inicio" sx={{ mr: 0.5 }}>
            <HomeRoundedIcon />
          </IconButton>
          <IconButton onClick={toggleMode} aria-label="Cambiar tema">
            {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
          <Button
            color="inherit"
            onClick={handleLogout}
            startIcon={<LogoutRoundedIcon />}
            sx={{ ml: 0.5, display: { xs: 'none', sm: 'inline-flex' } }}
          >
            Salir
          </Button>
        </Toolbar>

        <Box
          component="nav"
          aria-label="Navegación principal"
          sx={{
            width: '100%',
            borderTop: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
          }}
        >
          <Stack
            direction="row"
            sx={{
              maxWidth: 1240,
              mx: 'auto',
              px: { xs: 1, sm: 2 },
              overflowX: 'auto',
              scrollbarWidth: 'thin',
            }}
          >
            {links.map((link) => (
              <Button
                key={link.to}
                component={RouterLink}
                to={link.to}
                color="inherit"
                sx={{
                  minHeight: 48,
                  px: { xs: 1.5, sm: 2 },
                  borderRadius: 0,
                  borderBottom: '3px solid transparent',
                  whiteSpace: 'nowrap',
                  '&.active': {
                    color: 'success.main',
                    borderBottomColor: 'success.main',
                  },
                }}
              >
                {link.label}
              </Button>
            ))}
          </Stack>
        </Box>
      </AppBar>

      <Container component="main" maxWidth="lg" sx={{ py: { xs: 2.5, md: 4 }, px: { xs: 2, sm: 3 } }}>
        <Outlet />
      </Container>
    </>
  );
}