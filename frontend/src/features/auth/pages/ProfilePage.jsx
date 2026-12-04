import { useEffect, useState } from 'react';
import { Alert, Box, Button, Paper, TextField, Typography } from '@mui/material';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';

export default function ProfilePage() {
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

  return (
    <Paper sx={{ p: 3, maxWidth: 480 }}>
      <Typography variant="h5" gutterBottom>
        Mi perfil
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {user?.email}
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'grid', gap: 2 }}>
        {error && <Alert severity="error">{error}</Alert>}
        {ok && <Alert severity="success">Perfil actualizado</Alert>}
        <TextField label="Nombre" name="name" value={form.name} onChange={handleChange} required fullWidth />
        <TextField label="Moneda" name="currency" value={form.currency} onChange={handleChange} fullWidth />
        <TextField label="Presupuesto base mensual" name="baseBudget" type="number" value={form.baseBudget} onChange={handleChange} fullWidth />
        <Button type="submit" variant="contained" disabled={saving}>
          {saving ? 'Guardando...' : 'Guardar cambios'}
        </Button>
      </Box>
    </Paper>
  );
}