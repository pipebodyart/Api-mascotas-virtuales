// Importamos el Router de Express para definir las rutas de mascotas de forma modular
const express = require('express');

// Creamos una instancia de Router que agrupa todas las rutas relacionadas con mascotas
// Esto mantiene el código organizado y separado de la configuración principal de la app
const router = express.Router();

// Importamos las funciones del controlador que contienen la lógica de negocio
const {
  getAllPets,
  getPetById,
  createPet,
  updatePet,
  deletePet
} = require('../controllers/petController');

// GET / → Obtener todas las mascotas registradas
// Ejemplo: GET /api/pets
router.get('/', getAllPets);

// GET /:id → Obtener una mascota específica por su ID único de MongoDB
// Ejemplo: GET /api/pets/665a1b2c3d4e5f6a7b8c9d0e
router.get('/:id', getPetById);

// POST / → Crear una nueva mascota con los datos enviados en el body
// Ejemplo: POST /api/pets con body { name: "Luna", species: "Gato", age: 2 }
router.post('/', createPet);

// PUT /:id → Actualizar los datos de una mascota existente
// Ejemplo: PUT /api/pets/665a1b2c3d4e5f6a7b8c9d0e con body { mood: "cansado" }
router.put('/:id', updatePet);

// DELETE /:id → Eliminar (liberar) una mascota por su ID
// Ejemplo: DELETE /api/pets/665a1b2c3d4e5f6a7b8c9d0e
router.delete('/:id', deletePet);

// Exportamos el router para montarlo en app.js bajo el prefijo /api/pets
module.exports = router;
