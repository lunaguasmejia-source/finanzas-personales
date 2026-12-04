import { useMemo } from 'react';
import { Alert, Box, Card, CardContent, CircularProgress, Typography } from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { useDashboardData } from '../hooks/useDashboardData';
import { useAuth } from '../../auth/hooks/useAuth';
import { gastoPorCategoria, estadoPresupuesto } from '../../categories/utils/budget';
import { currentMonthKey } from '../../../shared/utils/dates';
import { formatMoney } from '../../../shared/utils/formatMoney';

export default function DashboardPage() {
  const { user } = useAuth();
  const currency = user?.currency || 'COP';
  const { transactions, categories, loading, error } = useDashboardData();
  const monthKey = currentMonthKey();

  const resumen = useMemo(() => {
    const delMes = transactions.filter((t) => t.date.startsWith(monthKey));
    const suma = (tipo) =>
      delMes.filter((t) => t.type === tipo).reduce((s, t) => s + Number(t.amount), 0);
    const ingresos = suma('ingreso');
    const gastos = suma('gasto');
    return { ingresos, gastos, balance: ingresos - gastos };
  }, [transactions, monthKey]);

  const gastos = useMemo(() => gastoPorCategoria(transactions, monthKey), [transactions, monthKey]);

  const datosPie = useMemo(
    () =>
      categories
        .filter((c) => gastos[c.id])
        .map((c) => ({ id: c.id, value: gastos[c.id], label: c.name })),
    [categories, gastos]
  );

  const alertas = useMemo(
    () =>
      categories
        .map((c) => ({ categoria: c, estado: estadoPresupuesto(gastos[c.id] || 0, c.monthlyLimit) }))
        .filter((x) => x.estado?.exceeded),
    [categories, gastos]
  );

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  const kpis = [
    { label: 'Ingresos del mes', value: resumen.ingresos, color: 'success.main' },
    { label: 'Gastos del mes', value: resumen.gastos, color: 'error.main' },
    { label: 'Balance', value: resumen.balance, color: resumen.balance >= 0 ? 'success.main' : 'error.main' },
  ];

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Typography variant="h5">Resumen de {monthKey}</Typography>

      {error && <Alert severity="error">{error}</Alert>}

      {alertas.map(({ categoria, estado }) => (
        <Alert key={categoria.id} severity="error">
          Superaste el presupuesto de {categoria.name} ({Math.round(estado.percent)} % del límite)
        </Alert>
      ))}

      {/* KPIs: 1 columna en celular, 3 en pantallas medianas */}
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
        {kpis.map((k) => (
          <Card key={k.label}>
            <CardContent>
              <Typography variant="body2" color="text.secondary">{k.label}</Typography>
              <Typography variant="h5" sx={{ color: k.color }}>{formatMoney(k.value, currency)}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Gráficos */}
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' } }}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Ingresos vs. gastos</Typography>
            <BarChart
              height={300}
              xAxis={[{ scaleType: 'band', data: ['Mes actual'] }]}
              series={[
                { data: [resumen.ingresos], label: 'Ingresos' },
                { data: [resumen.gastos], label: 'Gastos' },
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Gastos por categoría</Typography>
            {datosPie.length === 0 ? (
              <Typography color="text.secondary">Aún no hay gastos este mes</Typography>
            ) : (
              <PieChart height={300} series={[{ data: datosPie }]} />
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}