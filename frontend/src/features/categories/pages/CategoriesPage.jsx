import { useMemo, useState } from 'react';
import {
  Alert, Box, Button, Card, CardContent, Chip, CircularProgress, Dialog, DialogActions,
  DialogContent, DialogContentText, DialogTitle, IconButton, LinearProgress, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useCategories } from '../hooks/useCategories';
import { useTransactions } from '../../transactions/hooks/useTransactions';
import { useAuth } from '../../auth/hooks/useAuth';
import CategoryFormDialog from '../components/CategoryFormDialog';
import { gastoPorCategoria, estadoPresupuesto } from '../utils/budget';
import { currentMonthKey } from '../../../shared/utils/dates';
import { formatMoney } from '../../../shared/utils/formatMoney';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';

export default function CategoriesPage() {
  const { user } = useAuth();
  const currency = user?.currency || 'COP';
  const { categories, loading, error, createCategory, updateCategory, deleteCategory } = useCategories();
  const { transactions } = useTransactions();

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [actionError, setActionError] = useState('');

  const monthKey = currentMonthKey();
  const gastos = useMemo(() => gastoPorCategoria(transactions, monthKey), [transactions, monthKey]);

  const openNew = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (c) => {
    setEditing(c);
    setFormOpen(true);
  };

  const handleSubmit = async (data) => {
    if (editing) await updateCategory(editing.id, data);
    else await createCategory(data);
    setFormOpen(false);
  };

  // Si la categoría tiene transacciones, la API responde 409 y se muestra el mensaje
  const handleDelete = async () => {
    try {
      await deleteCategory(toDelete.id);
      setActionError('');
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setToDelete(null);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'grid', gap: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
        <Typography variant="h5">Categorías y presupuestos</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openNew}>
          Nueva categoría
        </Button>
      </Box>

      {error && <Alert severity="error">{error}</Alert>}
      {actionError && <Alert severity="error" onClose={() => setActionError('')}>{actionError}</Alert>}

      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' } }}>
        {categories.map((c) => {
          const gastado = gastos[c.id] || 0;
          const estado = c.type === 'gasto' ? estadoPresupuesto(gastado, c.monthlyLimit) : null;

          return (
            <Card key={c.id}>
              <CardContent sx={{ display: 'grid', gap: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6">{c.name}</Typography>
                  <Chip size="small" label={c.type} color={c.type === 'ingreso' ? 'success' : 'error'} />
                </Box>

                {estado ? (
                  <>
                    <Typography variant="body2" color="text.secondary">
                      {formatMoney(gastado, currency)} de {formatMoney(c.monthlyLimit, currency)} este mes
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(estado.percent, 100)}
                      color={estado.color}
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                    {estado.exceeded && (
                      <Alert severity="error">Superaste el presupuesto de {c.name}</Alert>
                    )}
                    {!estado.exceeded && estado.color === 'warning' && (
                      <Alert severity="warning">Estás cerca del límite ({Math.round(estado.percent)} %)</Alert>
                    )}
                  </>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    {c.type === 'gasto' ? 'Sin límite mensual' : 'Categoría de ingresos'}
                  </Typography>
                )}

                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <IconButton aria-label="Editar" onClick={() => openEdit(c)}><EditIcon /></IconButton>
                  <IconButton aria-label="Eliminar" onClick={() => setToDelete(c)}><DeleteIcon /></IconButton>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      {categories.length === 0 && (
        <Typography color="text.secondary">Aún no tienes categorías. Crea la primera.</Typography>
      )}

      <CategoryFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        initial={editing}
      />

      <Dialog open={!!toDelete} onClose={() => setToDelete(null)}>
        <DialogTitle>Eliminar categoría</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Seguro que quieres eliminar "{toDelete?.name}"? Si tiene transacciones asociadas, no se podrá eliminar.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setToDelete(null)}>Cancelar</Button>
          <Button color="error" onClick={handleDelete}>Eliminar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}