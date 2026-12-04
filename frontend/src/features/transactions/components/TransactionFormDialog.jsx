import { useEffect, useState } from 'react';
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from '@mui/material';
import { today } from '../../../shared/utils/dates';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';

const vacio = () => ({
  amount: '',
  description: '',
  date: today(),
  type: 'gasto',
  categoryId: '',
});

export default function TransactionFormDialog({ open, onClose, onSubmit, categories, initial }) {
  const [form, setForm] = useState(vacio());
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(
        initial
          ? {
              amount: initial.amount,
              description: initial.description || '',
              date: initial.date,
              type: initial.type,
              categoryId: initial.categoryId,
            }
          : vacio()
      );
      setError('');
    }
  }, [open, initial]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Al cambiar el tipo se limpia la categoría, porque solo se muestran las del mismo tipo
  const handleType = (e) => setForm({ ...form, type: e.target.value, categoryId: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSubmit({
        amount: Number(form.amount),
        description: form.description,
        date: form.date,
        type: form.type,
        categoryId: Number(form.categoryId),
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const categoriasDelTipo = categories.filter((c) => c.type === form.type);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>{initial ? 'Editar transacción' : 'Nueva transacción'}</DialogTitle>
        <DialogContent sx={{ display: 'grid', gap: 2, pt: 1 }}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField select label="Tipo" name="type" value={form.type} onChange={handleType} fullWidth sx={{ mt: 1 }}>
            <MenuItem value="gasto">Gasto</MenuItem>
            <MenuItem value="ingreso">Ingreso</MenuItem>
          </TextField>
          <TextField select label="Categoría" name="categoryId" value={form.categoryId} onChange={handleChange} required fullWidth
            helperText={categoriasDelTipo.length === 0 ? 'Primero crea una categoría de este tipo' : ''}>
            {categoriasDelTipo.map((c) => (
              <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
            ))}
          </TextField>
          <TextField label="Monto" name="amount" type="number" value={form.amount} onChange={handleChange} required fullWidth slotProps={{ htmlInput: { min: 0, step: 'any' } }} />
          <TextField label="Fecha" name="date" type="date" value={form.date} onChange={handleChange} required fullWidth slotProps={{ inputLabel: { shrink: true } }} />
          <TextField label="Descripción" name="description" value={form.description} onChange={handleChange} fullWidth />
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