/**
 * errorHandler - Middleware global de manejo de errores de Express.
 *
 * En Express, un middleware con 4 parámetros (err, req, res, next) se reconoce
 * automáticamente como manejador de errores. Debe registrarse DESPUÉS de todas
 * las rutas para capturar cualquier error no manejado en la cadena de middlewares.
 *
 * Su rol es centralizar la respuesta de errores para que todas las excepciones
 * no controladas devuelvan un formato JSON consistente al cliente.
 */
const errorHandler = (err, req, res, next) => {
  // Mostramos el error en consola para depuración del desarrollador
  // En producción, esto se reemplazaría por un logger profesional (ej: Winston)
  console.error('💥 Error no manejado:', err.stack || err.message);

  // Determinamos el código de estado: si ya fue asignado usamos ese, si no, 500 (error interno)
  // Esto permite que middlewares anteriores establezcan códigos específicos
  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;

  // Respondemos con un JSON estructurado que incluye el mensaje de error
  // En producción, no deberíamos exponer err.stack por seguridad
  res.status(statusCode).json({
    mensaje: 'Ha ocurrido un error en el servidor',
    error: err.message,
    // Solo mostramos el stack trace en desarrollo para facilitar la depuración
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack
  });
};

// Exportamos el middleware para usarlo en app.js como último middleware
module.exports = errorHandler;
