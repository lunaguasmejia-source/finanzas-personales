// Para rutas que no existen
exports.notFound = (req, res, next) => {
  res.status(404).json({
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
    status: 404,
  });
};

// Para cualquier error que llegue con next(err)
exports.errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || 'Error interno del servidor';

  if (err.name === 'SequelizeForeignKeyConstraintError') {
    status = 409;
    message = 'No se puede eliminar: el registro tiene datos asociados (por ejemplo, transacciones)';
  } else if (err.name === 'SequelizeUniqueConstraintError') {
    status = 409;
    message = 'Ya existe un registro con esos datos';
  } else if (err.name === 'SequelizeValidationError') {
    status = 400;
    message = err.errors.map((e) => e.message).join(', ');
  }

  if (status === 500) console.error(err);

  res.status(status).json({ message, status });
};