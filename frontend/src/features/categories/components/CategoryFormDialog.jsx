import { useEffect, useState } from 'react';
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from '@mui/material';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';

const vacio = { name: '', type: 'gasto', monthlyLimit: '' };

export default function CategoryFormDialog({ open, onClose, onSubmit, initial }) {
  const [form, setForm] = useState(vacio);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(
        initial
          ? { name: initial.name, type: initial.type, monthlyLimit: initial.monthlyLimit ?? '' }
          : vacio
      );
      setError('');
    }
  }, [open, initial]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSubmit({
        name: form.name,
        type: form.type,
        monthlyLimit: form.type === 'gasto' && form.monthlyLimit !== '' ? Number(form.monthlyLimit) : null,
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>{initial ? 'Editar categoría' : 'Nueva categoría'}</DialogTitle>
        <DialogContent sx={{ display: 'grid', gap: 2, pt: 1 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Nombre" name="name" value={form.name} onChange={handleChange} required fullWidth sx={{ mt: 1 }} />
          <TextField select label="Tipo" name="type" value={form.type} onChange={handleChange} fullWidth>
            <MenuItem value="gasto">Gasto</MenuItem>
            <MenuItem value="ingreso">Ingreso</MenuItem>
          </TextField>
          {form.type === 'gasto' && (
            <TextField label="Límite mensual (opcional)" name="monthlyLimit" type="number" value={form.monthlyLimit} onChange={handleChange} fullWidth slotProps={{ htmlInput: { min: 0, step: 'any' } }} />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancelar</Button>
          <Button type="submit" variant="contained" disabled={saving}>
            {saving ? 'Guardando...' : 'Guardar'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}