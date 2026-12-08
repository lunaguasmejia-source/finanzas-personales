import { useEffect, useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import CurrencyExchangeRoundedIcon from '@mui/icons-material/CurrencyExchangeRounded';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import SavingsOutlinedIcon from '@mui/icons-material/SavingsOutlined';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';

export default function ProfilePage() {
  const theme = useTheme();
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ name: '', currency: '', baseBudget: '' });
  const [error, setError] = useState('');
  const [ok, setOk] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        currency: user.currency || '',
        baseBudget: user.baseBudget ?? '',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setOk(false);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setOk(false);
    setSaving(true);
    try {
      await updateProfile({
        name: form.name,
        currency: form.currency,
        baseBudget: form.baseBudget === '' ? 0 : Number(form.baseBudget),
      });
      setOk(true);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const initials = (form.name || user?.email || 'U')
    .trim()
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  const formattedBudget = Number(form.baseBudget) > 0
    ? new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: form.currency || 'COP',
      maximumFractionDigits: 0,
    }).format(Number(form.baseBudget))
    : 'Sin presupuesto definido';

  const summaryIconStyles = {
    display: 'grid',
    width: 42,
    height: 42,
    flex: '0 0 auto',
    placeItems: 'center',
    borderRadius: '13px',
    backgroundColor: theme.palette.mode === 'dark'
      ? 'rgba(134, 239, 172, 0.10)'
      : 'rgba(22, 101, 52, 0.08)',
    color: theme.palette.mode === 'dark' ? '#86efac' : 'primary.main',
  };

  return (
    <Box sx={{ display: 'grid', gap: { xs: 2.25, md: 3 }, py: { xs: 1, md: 1.5 } }}>
      <Box sx={{ px: 0.25 }}>
        <Typography
          sx={{
            mb: 1,
            color: 'secondary.main',
            fontSize: '0.72rem',
            fontWeight: 800,
            letterSpacing: '0.13em',
          }}
        >
          TU ESPACIO PERSONAL
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-0.045em' }}>
          Mi perfil
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Administra tus datos y preferencias financieras.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(250px, 0.78fr) minmax(0, 1.65fr)' },
          alignItems: 'start',
          gap: 2.5,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            px: { xs: 2.25, md: 3 },
            pb: 3,
            borderRadius: '20px',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Box
            sx={{
              height: 110,
              mx: { xs: -2.25, md: -3 },
              background:
                'radial-gradient(circle at 85% 20%, rgba(255,255,255,.28) 0 3px, transparent 4px), linear-gradient(125deg, #14532d, #0f766e 70%, #4d9b69)',
            }}
          />

          <Avatar
            sx={{
              width: 82,
              height: 82,
              mt: '-42px',
              border: '5px solid',
              borderColor: 'background.paper',
              bgcolor: theme.palette.mode === 'dark' ? '#284333' : '#d9f3df',
              color: theme.palette.mode === 'dark' ? '#b8efc7' : '#14532d',
              fontSize: '1.65rem',
              fontWeight: 800,
              letterSpacing: '-0.04em',
            }}
          >
            {initials}
          </Avatar>

          <Box sx={{ display: 'grid', justifyItems: 'start', gap: 0.6, pt: 1.5 }}>
            <Typography variant="h5" sx={{ maxWidth: '100%', overflowWrap: 'anywhere', fontWeight: 750 }}>
              {form.name || 'Tu nombre'}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ maxWidth: '100%', overflowWrap: 'anywhere' }}
            >
              {user?.email || 'Correo de tu cuenta'}
            </Typography>
            <Chip
              icon={<CheckCircleOutlineRoundedIcon />}
              label="Cuenta activa"
              size="small"
              variant="outlined"
              sx={{
                mt: 1,
                borderColor: theme.palette.mode === 'dark'
                  ? 'rgba(134, 239, 172, 0.25)'
                  : 'rgba(21, 128, 61, 0.25)',
                backgroundColor: theme.palette.mode === 'dark'
                  ? 'rgba(134, 239, 172, 0.08)'
                  : 'rgba(21, 128, 61, 0.06)',
                color: theme.palette.mode === 'dark' ? '#a7f3b8' : 'success.main',
                fontWeight: 650,
              }}
            />
          </Box>

          <Divider sx={{ my: 2.5 }} />

          <Box sx={{ display: 'grid', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
              <Box sx={summaryIconStyles}><CurrencyExchangeRoundedIcon /></Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.76rem' }}>
                  Moneda preferida
                </Typography>
                <Typography sx={{ mt: 0.25, fontWeight: 750 }}>
                  {form.currency || 'COP'}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
              <Box sx={summaryIconStyles}><SavingsOutlinedIcon /></Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.76rem' }}>
                  Presupuesto mensual
                </Typography>
                <Typography
                  sx={{
                    mt: 0.25,
                    maxWidth: '100%',
                    overflowWrap: 'anywhere',
                    fontWeight: 750,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {formattedBudget}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            overflow: 'hidden',
            p: { xs: 2.25, md: 3 },
            borderRadius: '20px',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75, pb: 2.5 }}>
            <Box
              sx={{
                ...summaryIconStyles,
                width: 48,
                height: 48,
                borderRadius: '15px',
              }}
            >
              <PersonOutlineRoundedIcon />
            </Box>
            <Box>
              <Typography variant="h6">Información de la cuenta</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                Mantén tus datos al día para personalizar tu experiencia.
              </Typography>
            </Box>
          </Box>

          <Divider />

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'grid', gap: 2.5, pt: 2.75 }}>
            {error && <Alert severity="error">{error}</Alert>}
            {ok && <Alert severity="success">Perfil actualizado correctamente.</Alert>}

            <TextField
              label="Nombre completo"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              fullWidth
              autoComplete="name"
              helperText="Así aparecerá tu nombre en la aplicación."
            />
            <TextField
              label="Moneda principal"
              name="currency"
              value={form.currency}
              onChange={handleChange}
              fullWidth
              inputProps={{ maxLength: 3, style: { textTransform: 'uppercase' } }}
              helperText="Código de 3 letras, por ejemplo COP o USD."
            />
            <TextField
              label="Presupuesto base mensual"
              name="baseBudget"
              type="number"
              value={form.baseBudget}
              onChange={handleChange}
              fullWidth
              inputProps={{ min: 0, step: 1000, inputMode: 'decimal' }}
              helperText="Puedes ajustarlo cuando cambien tus metas."
            />

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
                flexDirection: { xs: 'column', sm: 'row' },
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Los cambios se guardan en tu cuenta.
              </Typography>
              <Button
                type="submit"
                variant="contained"
                disabled={saving}
                startIcon={saving ? null : <AccountBalanceWalletOutlinedIcon />}
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  minHeight: 46,
                  px: 2.5,
                  width: { xs: '100%', sm: 'auto' },
                  boxShadow: '0 7px 16px rgba(22, 101, 52, 0.16)',
                }}
              >
                {saving ? 'Guardando...' : 'Guardar cambios'}
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}