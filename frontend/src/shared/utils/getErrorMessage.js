export function getErrorMessage(error) {
  const data = error?.response?.data;
  if (!data) return 'No se pudo conectar con el servidor';
  if (Array.isArray(data.errors) && data.errors.length) {
    return data.errors.map((e) => e.message).join('. ');
  }
  return data.message || 'Ocurrió un error inesperado';
}