import { useMemo } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  LinearProgress,
  Typography,
  useTheme,
} from '@mui/material';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import DonutLargeRoundedIcon from '@mui/icons-material/DonutLargeRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import { BarChart } from '@mui/x-charts/BarChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { useNavigate } from 'react-router-dom';
import { useDashboardData } from '../hooks/useDashboardData';
import { useAuth } from '../../auth/hooks/useAuth';
import { gastoPorCategoria, estadoPresupuesto } from '../../categories/utils/budget';
import { currentMonthKey } from '../../../shared/utils/dates';
import { formatMoney } from '../../../shared/utils/formatMoney';

export default function DashboardPage() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { user } = useAuth();
  const currency = user?.currency || 'COP';
  const { transactions, categories, loading, error } = useDashboardData();
  const monthKey = currentMonthKey();

  const monthLabel = new Intl.DateTimeFormat('es-CO', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${monthKey}-01T12:00:00`));

  const resumen = useMemo(() => {
    const delMes = transactions.filter((t) => t.date.startsWith(monthKey));
    const suma = (tipo) => delMes
      .filter((t) => t.type === tipo)
      .reduce((total, t) => total + Number(t.amount), 0);
    const ingresos = suma('ingreso');
    const gastos = suma('gasto');

    return {
      ingresos,
      gastos,
      balance: ingresos - gastos,
      movimientos: delMes.length,
      ahorro: ingresos > 0 ? ((ingresos - gastos) / ingresos) * 100 : null,
    };
  }, [transactions, monthKey]);

  const gastosPorCategoria = useMemo(
    () => gastoPorCategoria(transactions, monthKey),
    [transactions, monthKey]
  );

  const datosPie = useMemo(
    () => categories
      .filter((category) => gastosPorCategoria[category.id])
      .map((category) => ({
        id: category.id,
        value: gastosPorCategoria[category.id],
        label: category.name,
      })),
    [categories, gastosPorCategoria]
  );

  const presupuesto = useMemo(() => {
    const limitadas = categories.filter(
      (category) => category.type === 'gasto' && Number(category.monthlyLimit) > 0
    );
    const limite = limitadas.reduce((total, category) => total + Number(category.monthlyLimit), 0);
    const gastado = limitadas.reduce(
      (total, category) => total + Number(gastosPorCategoria[category.id] || 0),
      0
    );

    return {
      limite,
      gastado,
      porcentaje: limite > 0 ? (gastado / limite) * 100 : null,
    };
  }, [categories, gastosPorCategoria]);

  const alertas = useMemo(
    () => categories
      .map((category) => ({
        category,
        estado: estadoPresupuesto(gastosPorCategoria[category.id] || 0, category.monthlyLimit),
      }))
      .filter(({ estado }) => estado?.exceeded),
    [categories, gastosPorCategoria]
  );

  if (loading) {
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', minHeight: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  const metricCards = [
    {
      label: 'Ingresos',
      value: formatMoney(resumen.ingresos, currency),
      note: 'Entradas registradas',
      icon: ArrowDownwardRoundedIcon,
      color: 'success.main',
      soft: theme.palette.mode === 'dark' ? 'rgba(134,239,172,.11)' : 'rgba(21,128,61,.09)',
    },
    {
      label: 'Gastos',
      value: formatMoney(resumen.gastos, currency),
      note: 'Salidas registradas',
      icon: ArrowUpwardRoundedIcon,
      color: 'error.main',
      soft: theme.palette.mode === 'dark' ? 'rgba(252,165,165,.11)' : 'rgba(185,28,28,.08)',
    },
    {
      label: 'Balance disponible',
      value: formatMoney(resumen.balance, currency),
      note: resumen.balance >= 0 ? 'Saldo positivo' : 'Saldo por debajo de cero',
      icon: AccountBalanceWalletRoundedIcon,
      color: resumen.balance >= 0 ? 'secondary.main' : 'error.main',
      soft: theme.palette.mode === 'dark' ? 'rgba(103,232,208,.10)' : 'rgba(15,118,110,.08)',
    },
  ];

  const overviewCards = [
    {
      label: 'Tasa de ahorro',
      value: resumen.ahorro === null ? '—' : `${Math.round(resumen.ahorro)} %`,
      icon: SavingsRoundedIcon,
      color: 'success.main',
    },
    {
      label: 'Movimientos',
      value: resumen.movimientos.toLocaleString('es-CO'),
      icon: ReceiptLongRoundedIcon,
      color: 'secondary.main',
    },
    {
      label: 'Presupuesto usado',
      value: presupuesto.porcentaje === null ? '—' : `${Math.round(presupuesto.porcentaje)} %`,
      icon: DonutLargeRoundedIcon,
      color: 'warning.main',
    },
  ];

  return (
    <Box sx={{ display: 'grid', gap: { xs: 2.5, md: 3 }, py: { xs: 1, md: 1.5 } }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
        }}
      >
        <Box>
          <Typography
            sx={{ mb: 0.75, color: 'secondary.main', fontSize: '0.72rem', fontWeight: 850, letterSpacing: '0.12em' }}
          >
            RESUMEN FINANCIERO
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 850, letterSpacing: '-0.045em', textTransform: 'capitalize' }}>
            {monthLabel}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              px: 1.5,
              py: 1,
              borderRadius: '999px',
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: 'background.paper',
            }}
          >
            <CalendarMonthRoundedIcon sx={{ fontSize: 18, color: 'secondary.main' }} />
            <Typography variant="body2" sx={{ fontWeight: 700, textTransform: 'capitalize' }}>{monthLabel}</Typography>
          </Box>
          <Button variant="contained" onClick={() => navigate('/transactions')}>
            Nueva transacción
          </Button>
        </Box>
      </Box>

      {error && <Alert severity="error">{error}</Alert>}

      {alertas.map(({ category, estado }) => (
        <Alert key={category.id} severity="error" sx={{ borderRadius: '12px' }}>
          Superaste el presupuesto de {category.name} ({Math.round(estado.percent)} % del límite)
        </Alert>
      ))}

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
        {metricCards.map((metric) => (
          <Card
            key={metric.label}
            elevation={0}
            sx={{
              borderRadius: '18px',
              border: '1px solid',
              borderColor: 'divider',
              borderTop: '3px solid',
              borderTopColor: metric.color,
            }}
          >
            <CardContent sx={{ p: { xs: 2.25, md: 2.5 }, '&:last-child': { pb: { xs: 2.25, md: 2.5 } } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>{metric.label}</Typography>
                <Avatar sx={{ width: 40, height: 40, bgcolor: metric.soft, color: metric.color }}>
                  <metric.icon />
                </Avatar>
              </Box>
              <Typography
                sx={{
                  mt: 2,
                  color: metric.color,
                  fontSize: { xs: '1.45rem', sm: '1.65rem' },
                  fontWeight: 850,
                  letterSpacing: '-0.045em',
                  overflowWrap: 'anywhere',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {metric.value}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>{metric.note}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2 }}>
        {overviewCards.map((item) => (
          <Card elevation={0} key={item.label} sx={{ borderRadius: '16px', border: '1px solid', borderColor: 'divider' }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 2, '&:last-child': { pb: 2 } }}>
              <Avatar sx={{ width: 42, height: 42, bgcolor: 'action.hover', color: item.color }}>
                <item.icon />
              </Avatar>
              <Box>
                <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                <Typography sx={{ mt: 0.25, fontWeight: 850, fontVariantNumeric: 'tabular-nums' }}>{item.value}</Typography>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {presupuesto.porcentaje !== null && (
        <Card elevation={0} sx={{ borderRadius: '16px', border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ p: 2.25, '&:last-child': { pb: 2.25 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.25, gap: 2 }}>
              <Typography variant="body2" sx={{ fontWeight: 750 }}>Uso de presupuesto mensual</Typography>
              <Typography variant="body2" color="text.secondary">
                {formatMoney(presupuesto.gastado, currency)} de {formatMoney(presupuesto.limite, currency)}
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={Math.min(presupuesto.porcentaje, 100)}
              color={presupuesto.porcentaje > 100 ? 'error' : presupuesto.porcentaje > 80 ? 'warning' : 'success'}
              sx={{ height: 9, borderRadius: 99 }}
            />
          </CardContent>
        </Card>
      )}

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.15fr .85fr' }, gap: 2 }}>
        <Card elevation={0} sx={{ minWidth: 0, borderRadius: '18px', border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>Ingresos y gastos</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Comparación del mes actual</Typography>
            <BarChart
              height={300}
              colors={theme.palette.mode === 'dark' ? ['#86efac', '#fca5a5'] : ['#15803d', '#b91c1c']}
              xAxis={[{ scaleType: 'band', data: ['Mes actual'] }]}
              series={[
                { data: [resumen.ingresos], label: 'Ingresos' },
                { data: [resumen.gastos], label: 'Gastos' },
              ]}
            />
          </CardContent>
        </Card>

        <Card elevation={0} sx={{ minWidth: 0, borderRadius: '18px', border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>Gastos por categoría</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Distribución del mes</Typography>
            {datosPie.length === 0 ? (
              <Box sx={{ minHeight: 300, display: 'grid', placeItems: 'center' }}>
                <Typography color="text.secondary">Aún no hay gastos este mes</Typography>
              </Box>
            ) : (
              <PieChart
                height={300}
                colors={theme.palette.mode === 'dark'
                  ? ['#86efac', '#67e8d0', '#fcd34d', '#c4b5fd', '#fca5a5']
                  : ['#15803d', '#0f766e', '#a16207', '#5750a4', '#b91c1c']}
                series={[{ data: datosPie, innerRadius: 58, paddingAngle: 2 }]}
              />
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}