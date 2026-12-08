import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Avatar,
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import Brightness4RoundedIcon from '@mui/icons-material/Brightness4Rounded';
import Brightness7RoundedIcon from '@mui/icons-material/Brightness7Rounded';
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import { useAuth } from '../../auth/hooks/useAuth';
import { useColorMode } from '../../../theme/ThemeContext';

const features = [
  {
    icon: ReceiptLongRoundedIcon,
    title: 'Controla tus movimientos',
    description: 'Registra ingresos y gastos en segundos y encuentra cada detalle con filtros claros.',
  },
  {
    icon: CategoryRoundedIcon,
    title: 'Organiza por categorías',
    description: 'Crea categorías y límites mensuales para entender exactamente a dónde va tu dinero.',
  },
  {
    icon: BarChartRoundedIcon,
    title: 'Visualiza tus finanzas',
    description: 'Consulta resúmenes visuales, balances y tendencias sin hojas de cálculo complicadas.',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const { mode, toggleMode } = useColorMode();
  const { isAuthenticated } = useAuth();
  const [hovered, setHovered] = useState(false);

  const goToApp = () => navigate(isAuthenticated ? '/dashboard' : '/register');

  return (
    <Box
      sx={{
        minHeight: '100vh',
        overflow: 'hidden',
        bgcolor: 'background.default',
        backgroundImage:
          theme.palette.mode === 'dark'
            ? 'radial-gradient(circle at 78% 16%, rgba(74,222,128,.12), transparent 28rem), radial-gradient(circle at 15% 82%, rgba(20,184,166,.08), transparent 26rem)'
            : 'radial-gradient(circle at 78% 16%, rgba(74,222,128,.18), transparent 28rem), radial-gradient(circle at 15% 82%, rgba(20,184,166,.10), transparent 26rem)',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2.25, sm: 4 } }}>
        <Box component="header" sx={{ height: 82, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Stack direction="row" alignItems="center" spacing={1.25}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
              <AccountBalanceWalletRoundedIcon sx={{ color: 'primary.contrastText' }} />
            </Avatar>
            <Typography sx={{ fontWeight: 850, letterSpacing: '-0.04em', fontSize: '1.05rem' }}>
              Finanzas Personales
            </Typography>
          </Stack>

          <Stack direction="row" spacing={{ xs: 0.5, sm: 1 }} alignItems="center">
            <IconButton onClick={toggleMode} aria-label="Cambiar tema">
              {mode === 'dark' ? <Brightness7RoundedIcon /> : <Brightness4RoundedIcon />}
            </IconButton>
            {!isAuthenticated && (
              <Button variant="text" onClick={() => navigate('/login')} sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
                Iniciar sesión
              </Button>
            )}
            <Button variant="contained" onClick={goToApp} sx={{ minHeight: 44, px: { xs: 1.5, sm: 2.25 } }}>
              {isAuthenticated ? 'Ir al dashboard' : 'Crear cuenta'}
            </Button>
          </Stack>
        </Box>

        <Box
          sx={{
            minHeight: { xs: 'calc(100vh - 82px)', lg: 680 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1.05fr 0.95fr' },
            alignItems: 'center',
            gap: { xs: 6, lg: 8 },
            py: { xs: 5, md: 8 },
          }}
        >
          <Box sx={{ maxWidth: 650 }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2.5 }}>
              <Box sx={{ width: 34, height: 3, borderRadius: 99, bgcolor: 'success.main' }} />
              <Typography sx={{ color: 'success.main', fontSize: '.78rem', fontWeight: 850, letterSpacing: '.12em' }}>
                CLARIDAD PARA TU DINERO
              </Typography>
            </Stack>

            <Typography
              component="h1"
              sx={{
                maxWidth: 620,
                fontSize: { xs: '3.15rem', sm: '4.2rem', lg: '5rem' },
                lineHeight: 0.98,
                letterSpacing: '-0.065em',
                fontWeight: 850,
              }}
            >
              Tus finanzas,{' '}
              <Box component="span" sx={{ color: 'success.main' }}>bajo control.</Box>
            </Typography>

            <Typography
              sx={{
                maxWidth: 560,
                mt: 3,
                color: 'text.secondary',
                fontSize: { xs: '1.05rem', md: '1.18rem' },
                lineHeight: 1.7,
              }}
            >
              Una forma sencilla de registrar ingresos y gastos, organizar presupuestos y tomar mejores decisiones cada mes.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} sx={{ mt: 4 }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={goToApp}
                sx={{ minHeight: 52, px: 3, borderRadius: '14px' }}
              >
                {isAuthenticated ? 'Abrir mis finanzas' : 'Empieza gratis'}
              </Button>
              {!isAuthenticated && (
                <Button variant="outlined" size="large" onClick={() => navigate('/login')} sx={{ minHeight: 52, px: 3, borderRadius: '14px' }}>
                  Tengo una cuenta
                </Button>
              )}
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 3, color: 'text.secondary' }}>
              <LockRoundedIcon sx={{ fontSize: 17 }} />
              <Typography variant="body2">Tus datos permanecen asociados a tu cuenta.</Typography>
            </Stack>
          </Box>

          <Box
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            sx={{ position: 'relative', maxWidth: 520, width: '100%', justifySelf: 'end' }}
          >
            <Box
              sx={{
                position: 'absolute',
                inset: '-18px -28px 18px 30px',
                borderRadius: '38px',
                bgcolor: theme.palette.mode === 'dark' ? 'rgba(134,239,172,.06)' : 'rgba(22,101,52,.06)',
                transform: hovered ? 'rotate(2deg) scale(1.01)' : 'rotate(-1deg)',
                transition: 'transform 300ms ease',
              }}
            />
            <Box
              sx={{
                position: 'relative',
                borderRadius: '28px',
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
                boxShadow: theme.palette.mode === 'dark'
                  ? '0 28px 70px rgba(0,0,0,.32)'
                  : '0 28px 70px rgba(31,78,48,.15)',
                p: { xs: 2, sm: 3 },
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Balance disponible</Typography>
                  <Typography sx={{ mt: 0.5, fontWeight: 850, fontSize: '2rem', letterSpacing: '-0.05em' }}>
                    $1.850.000
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: 'success.main', width: 48, height: 48 }}>
                  <TrendingUpRoundedIcon sx={{ color: 'success.contrastText' }} />
                </Avatar>
              </Stack>

              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
                {[
                  ['Ingresos', '$2.800.000', 'success.main'],
                  ['Gastos', '$950.000', 'error.main'],
                ].map(([label, value, color]) => (
                  <Box key={label} sx={{ p: 2, borderRadius: '16px', bgcolor: 'action.hover' }}>
                    <Typography variant="caption" color="text.secondary">{label}</Typography>
                    <Typography sx={{ mt: 0.5, color, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>{value}</Typography>
                  </Box>
                ))}
              </Box>

              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', alignItems: 'end', gap: 1, height: 150, mt: 2.5, px: 0.5 }}>
                {[42, 65, 52, 84, 58, 92, 72].map((height, index) => (
                  <Box
                    key={index}
                    sx={{
                      height: `${height}%`,
                      borderRadius: '8px 8px 3px 3px',
                      bgcolor: index === 5 ? 'success.main' : 'rgba(21,128,61,.16)',
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Box>
        </Box>

        <Box component="section" sx={{ pb: { xs: 6, md: 10 } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
              gap: 2,
            }}
          >
            {features.map(({ icon: Icon, title, description }) => (
              <Box
                key={title}
                sx={{
                  p: { xs: 2.5, md: 3 },
                  minHeight: 190,
                  borderRadius: '20px',
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                }}
              >
                <Avatar sx={{ bgcolor: 'action.hover', color: 'success.main', width: 48, height: 48 }}>
                  <Icon />
                </Avatar>
                <Typography variant="h6" sx={{ mt: 2.25, fontWeight: 800 }}>{title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>
                  {description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
