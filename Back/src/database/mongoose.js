// Importamos mongoose para interactuar con MongoDB desde Node.js
const mongoose = require('mongoose');

/**
 * connectDB - Establece la conexión con la base de datos MongoDB.
 *
 * Usa la URI definida en las variables de entorno (MONGO_URI).
 * Si no existe, utiliza una URI local como respaldo.
 * En caso de fallo, el proceso se cierra con código 1 para evitar
 * que el servidor funcione sin base de datos.
 */
const connectDB = async () => {
  try {
    // Intentamos obtener la URI de las variables de entorno; si no existe, usamos la URI local
    // Esto permite flexibilidad entre entornos de desarrollo y producción
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mascotasdb';

    // Realizamos la conexión con mongoose.connect(), que retorna una promesa
    // No necesitamos opciones adicionales porque Mongoose 6+ las maneja internamente
    const conn = await mongoose.connect(uri);

    // Mostramos en consola la confirmación de conexión exitosa con el host
    // Esto ayuda a verificar rápidamente a qué servidor de BD estamos conectados
    console.log(`✅ MongoDB conectado: ${conn.connection.host}`);
  } catch (error) {
    // Si la conexión falla, mostramos el error en consola para depuración
    console.error(`❌ Error al conectar a MongoDB: ${error.message}`);

    // Terminamos el proceso con código 1 (error) porque sin BD el servidor no puede funcionar
    // Esto evita que la API responda peticiones sin acceso a datos
    process.exit(1);
  }
};

// Exportamos la función para usarla en server.js al arrancar la aplicación
module.exports = connectDB;
