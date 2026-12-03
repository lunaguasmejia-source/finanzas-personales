// Fecha de hoy en formato AAAA-MM-DD usando la hora local
export function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

// Mes actual en formato AAAA-MM (ej. "2026-12")
export function currentMonthKey() {
  return today().slice(0, 7);
}