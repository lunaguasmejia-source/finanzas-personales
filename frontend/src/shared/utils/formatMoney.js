export function formatMoney(value, currency = 'COP') {
  const n = Number(value) || 0;
  try {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    // si la moneda no es un código válido (por ejemplo "pesos")
    return `${currency} ${n.toLocaleString('es-CO')}`;
  }
}