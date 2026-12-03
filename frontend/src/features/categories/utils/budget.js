// Suma los gastos del mes por categoría -> { categoryId: total }
export function gastoPorCategoria(transactions, monthKey) {
  const totales = {};
  transactions
    .filter((t) => t.type === 'gasto' && t.date.startsWith(monthKey))
    .forEach((t) => {
      totales[t.categoryId] = (totales[t.categoryId] || 0) + Number(t.amount);
    });
  return totales;
}

// Devuelve el estado del presupuesto de una categoría (o null si no tiene límite)
export function estadoPresupuesto(gastado, limite) {
  const l = Number(limite);
  if (!l) return null;
  const percent = (gastado / l) * 100;
  return {
    percent,
    exceeded: percent > 100,
    color: percent > 100 ? 'error' : percent >= 80 ? 'warning' : 'success',
  };
}