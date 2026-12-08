import { useState } from 'react';
import { Link as RouterLink, Navigate, useNavigate } from 'react-router-dom';
import { Alert, Box, Button, Container, Link, Paper, TextField, Typography } from '@mui/material';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';

export default function RegisterPage() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    currency: 'COP',
    baseBudget: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({
        ...form,
        baseBudget: form.baseBudget === '' ? 0 : Number(form.baseBudget),
      });
      navigate('/dashboard');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container component="main" maxWidth="xs" sx={{ mt: 8 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Crear cuenta
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'grid', gap: 2 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Nombre" name="name" value={form.name} onChange={handleChange} required fullWidth />
          <TextField label="Correo" name="email" type="email" value={form.email} onChange={handleChange} required fullWidth />
          <TextField label="Contraseña (mínimo 6 caracteres)" name="password" type="password" value={form.password} onChange={handleChange} required fullWidth />
          <TextField label="Moneda (ej. COP, USD)" name="currency" value={form.currency} onChange={handleChange} fullWidth />
          <TextField label="Presupuesto base mensual" name="baseBudget" type="number" value={form.baseBudget} onChange={handleChange} fullWidth />
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Creando...' : 'Registrarme'}
          </Button>
          <Typography variant="body2">
            ¿Ya tienes cuenta?{' '}
            <Link component={RouterLink} to="/login">
              Inicia sesión
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}