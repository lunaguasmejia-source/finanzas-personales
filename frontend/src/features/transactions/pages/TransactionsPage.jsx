import { useMemo, useState } from 'react';
import {
  Alert, Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent,
  DialogContentText, DialogTitle, IconButton, MenuItem, Paper, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTransactions } from '../hooks/useTransactions';
import { useCategories } from '../../categories/hooks/useCategories';
import { useAuth } from '../../auth/hooks/useAuth';
import TransactionFormDialog from '../components/TransactionFormDialog';
import { formatMoney } from '../../../shared/utils/formatMoney';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';

const filtrosVacios = { from: '', to: '', type: '', categoryId: '', search: '' };

export default function TransactionsPage() {
  const { user } = useAuth();
  const currency = user?.currency || 'COP';
  const { transactions, loading, error, createTransaction, updateTransaction, deleteTransaction } = useTransactions();
  const { categories } = useCategories();

  const [filters, setFilters] = useState(filtrosVacios);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [actionError, setActionError] = useState('');

  const handleFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  // Filtros aplicados con useMemo
  const filtered = useMemo(() => {
    const texto = filters.search.trim().toLowerCase();
    return transactions.filter((t) => {
      if (filters.from && t.date < filters.from) return false;
      if (filters.to && t.date > filters.to) return false;
      if (filters.type && t.type !== filters.type) return false;
      if (filters.categoryId && Number(t.categoryId) !== Number(filters.categoryId)) return false;
      if (texto && !(t.description || '').toLowerCase().includes(texto)) return false;
      return true;
    });
  }, [transactions, filters]);

  const openNew = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (t) => {
    setEditing(t);
    setFormOpen(true);
  };

  const handleSubmit = async (data) => {
    if (editing) await updateTransaction(editing.id, data);
    else await createTransaction(data);
    setFormOpen(false);
  };

  const handleDelete = async () => {
    try {
      await deleteTransaction(toDelete.id);
      setActionError('');
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setToDelete(null);
    }
  };

  return (
    <Box sx={{ display: 'grid', gap: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
        <Typography variant="h5">Transacciones</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openNew}>
          Nueva transacción
        </Button>
      </Box>

      {error && <Alert severity="error">{error}</Alert>}
      {actionError && <Alert severity="error" onClose={() => setActionError('')}>{actionError}</Alert>}

      {/* Filtros */}
      <Paper sx={{ p: 2 }}>
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(5, 1fr)' } }}>
          <TextField label="Desde" name="from" type="date" value={filters.from} onChange={handleFilter} slotProps={{ inputLabel: { shrink: true } }} />
          <TextField label="Hasta" name="to" type="date" value={filters.to} onChange={handleFilter} slotProps={{ inputLabel: { shrink: true } }} />
          <TextField select label="Tipo" name="type" value={filters.type} onChange={handleFilter}>
            <MenuItem value="">Todos</MenuItem>
            <MenuItem value="ingreso">Ingreso</MenuItem>
            <MenuItem value="gasto">Gasto</MenuItem>
          </TextField>
          <TextField select label="Categoría" name="categoryId" value={filters.categoryId} onChange={handleFilter}>
            <MenuItem value="">Todas</MenuItem>
            {categories.map((c) => (
              <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
            ))}
          </TextField>
          <TextField label="Buscar en descripción" name="search" value={filters.search} onChange={handleFilter} />
        </Box>
        <Button sx={{ mt: 2 }} onClick={() => setFilters(filtrosVacios)}>
          Limpiar filtros
        </Button>
      </Paper>

      {/* Tabla */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Fecha</TableCell>
                <TableCell>Descripción</TableCell>
                <TableCell>Categoría</TableCell>
                <TableCell>Tipo</TableCell>
                <TableCell align="right">Monto</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No hay transacciones para mostrar
                  </TableCell>
                </TableRow>
              )}
              {filtered.map((t) => (
                <TableRow key={t.id} hover>
                  <TableCell>{t.date}</TableCell>
                  <TableCell>{t.description}</TableCell>
                  <TableCell>{t.Category?.name}</TableCell>
                  <TableCell>
                    <Chip size="small" label={t.type} color={t.type === 'ingreso' ? 'success' : 'error'} />
                  </TableCell>
                  <TableCell align="right">{formatMoney(t.amount, currency)}</TableCell>
                  <TableCell align="right">
                    <IconButton aria-label="Editar" onClick={() => openEdit(t)}><EditIcon /></IconButton>
                    <IconButton aria-label="Eliminar" onClick={() => setToDelete(t)}><DeleteIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TransactionFormDialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        categories={categories}
        initial={editing}
      />

      {/* Confirmación de eliminar */}
      <Dialog open={!!toDelete} onClose={() => setToDelete(null)}>
        <DialogTitle>Eliminar transacción</DialogTitle>
        <DialogContent>
          <DialogContentText>¿Seguro que quieres eliminar esta transacción? No se puede deshacer.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setToDelete(null)}>Cancelar</Button>
          <Button color="error" onClick={handleDelete}>Eliminar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}