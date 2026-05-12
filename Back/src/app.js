// Importamos Express, el framework que gestiona las rutas y middlewares del servidor
const express = require('express');

// Importamos cors para permitir peticiones desde otros orígenes (ej: el frontend en Vite)
const cors = require('cors');

// Importamos las rutas de mascotas que contienen los endpoints CRUD
const petRoutes = require('./routes/pet.routes');

// Importamos el middleware global de errores para capturar excepciones no controladas
const errorHandler = require('./middlewares/errorHandler');

// Creamos la instancia de la aplicación Express
// Esta instancia es el corazón del servidor: gestiona peticiones, middlewares y rutas
const app = express();

// Middleware para parsear el cuerpo de las peticiones como JSON
// Sin esto, req.body sería undefined al recibir datos del cliente
app.use(express.json());

// Middleware CORS: permite que el frontend (puerto 5173) haga peticiones al backend (puerto 3000)
// Sin CORS, el navegador bloquearía las peticiones por política de mismo origen
app.use(cors({
  origin: 'http://localhost:5173' // Solo permitimos peticiones desde el frontend de Vite
}));

// Ruta raíz de la API - sirve como verificación rápida de que el servidor funciona
// Útil para health checks y para confirmar la versión de la API
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Mascotas Virtuales 🐾',
    version: '1.0.0'
  });
});

// Montamos las rutas de mascotas bajo el prefijo /api/pets
// Todas las rutas definidas en petRoutes quedarán como: /api/pets, /api/pets/:id, etc.
app.use('/api/pets', petRoutes);

// Registramos el middleware de errores AL FINAL de todos los middlewares y rutas
// Express lo reconoce como error handler por tener 4 parámetros (err, req, res, next)
app.use(errorHandler);

// Exportamos la app configurada para usarla en server.js
// Separar app de server facilita las pruebas unitarias
module.exports = app;
