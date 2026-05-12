// Cargamos las variables de entorno desde el archivo .env ANTES de cualquier otra importación
// Esto asegura que process.env.MONGO_URI y process.env.PORT estén disponibles
require('dotenv').config();

// Importamos la aplicación Express ya configurada con rutas y middlewares
const app = require('./app');

// Importamos la función que conecta a MongoDB
const connectDB = require('./database/mongoose');

// Definimos el puerto del servidor: primero busca en las variables de entorno,
// y si no existe, usa el puerto 3000 como valor por defecto
const PORT = process.env.PORT || 3000;

/**
 * startServer - Función principal que arranca el servidor.
 *
 * Primero conecta a la base de datos y luego inicia Express.
 * Si la conexión a MongoDB falla, connectDB() ya maneja el process.exit(1).
 */
const startServer = async () => {
  // Conectamos a MongoDB antes de aceptar peticiones
  // Es importante esperar la conexión para no responder sin acceso a datos
  await connectDB();

  // Iniciamos el servidor Express en el puerto definido
  // El callback confirma en consola que todo está listo
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📡 API disponible en http://localhost:${PORT}/api/pets`);
  });
};

// Ejecutamos la función de arranque
// Usamos .catch() como red de seguridad para cualquier error no previsto
startServer().catch((error) => {
  console.error('💥 Error fatal al iniciar el servidor:', error);
  process.exit(1);
});
