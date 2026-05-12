// Importamos el modelo Pet para realizar operaciones CRUD en la base de datos
const Pet = require('../models/Pet.mongoose');

/**
 * getAllPets - Obtiene todas las mascotas almacenadas en la base de datos.
 * Responde con un array JSON de mascotas y código 200 (éxito).
 */
const getAllPets = async (req, res) => {
  try {
    // Buscamos todas las mascotas sin filtro; find() sin argumentos retorna todos los documentos
    const pets = await Pet.find();

    // Respondemos con código 200 (OK) y el array de mascotas encontradas
    res.status(200).json(pets);
  } catch (error) {
    // Si ocurre un error inesperado (ej: problema de conexión a BD), respondemos con 500
    res.status(500).json({ mensaje: 'Error al obtener las mascotas', error: error.message });
  }
};

/**
 * getPetById - Busca una mascota específica por su ID de MongoDB.
 * Maneja el caso donde el ID no existe (404) o tiene formato inválido (400).
 */
const getPetById = async (req, res) => {
  try {
    // Extraemos el ID de los parámetros de la URL (ej: /api/pets/abc123)
    const { id } = req.params;

    // Buscamos la mascota por su _id único de MongoDB
    const pet = await Pet.findById(id);

    // Si findById no encuentra nada, retorna null; en ese caso respondemos 404
    if (!pet) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada con ese ID' });
    }

    // Si la mascota existe, la enviamos con código 200
    res.status(200).json(pet);
  } catch (error) {
    // CastError ocurre cuando el ID no tiene el formato válido de ObjectId de MongoDB
    // Lo detectamos para dar un mensaje más claro al usuario
    if (error.name === 'CastError') {
      return res.status(400).json({ mensaje: 'El ID proporcionado no es válido' });
    }

    // Para cualquier otro error, respondemos con 500 (error interno del servidor)
    res.status(500).json({ mensaje: 'Error al buscar la mascota', error: error.message });
  }
};

/**
 * createPet - Crea una nueva mascota en la base de datos.
 * Valida que los campos obligatorios estén presentes antes de guardar.
 * Responde con código 201 (creado) y la mascota creada.
 */
const createPet = async (req, res) => {
  try {
    // Extraemos los datos del cuerpo de la petición enviados por el cliente
    const { name, species, mood, age } = req.body;

    // Validamos manualmente que los campos obligatorios existan
    // Aunque Mongoose también valida, esto nos da mensajes más controlados
    if (!name || !species || age === undefined) {
      return res.status(400).json({
        mensaje: 'Los campos name, species y age son obligatorios'
      });
    }

    // Creamos una nueva instancia del modelo Pet con los datos recibidos
    const newPet = new Pet({ name, species, mood, age });

    // Guardamos la mascota en MongoDB; save() aplica las validaciones del esquema
    const savedPet = await newPet.save();

    // Respondemos con 201 (Created) y la mascota guardada (incluye el _id generado)
    res.status(201).json(savedPet);
  } catch (error) {
    // Si Mongoose detecta un error de validación (ej: mood inválido), respondemos 400
    if (error.name === 'ValidationError') {
      return res.status(400).json({ mensaje: 'Error de validación', error: error.message });
    }

    // Para errores no esperados, respondemos con 500
    res.status(500).json({ mensaje: 'Error al crear la mascota', error: error.message });
  }
};

/**
 * updatePet - Actualiza los datos de una mascota existente.
 * Usa findByIdAndUpdate con opciones para retornar el documento actualizado
 * y ejecutar las validaciones del esquema.
 */
const updatePet = async (req, res) => {
  try {
    // Extraemos el ID de los parámetros de la URL
    const { id } = req.params;

    // Actualizamos la mascota con los datos del body
    // { new: true } hace que retorne el documento DESPUÉS de la actualización
    // { runValidators: true } asegura que los nuevos valores cumplan las validaciones del esquema
    const updatedPet = await Pet.findByIdAndUpdate(id, req.body, {
      new: true,           // Retorna el documento actualizado, no el original
      runValidators: true  // Aplica las validaciones del esquema a los nuevos datos
    });

    // Si no se encontró la mascota con ese ID, respondemos 404
    if (!updatedPet) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada para actualizar' });
    }

    // Respondemos con 200 y la mascota ya actualizada
    res.status(200).json(updatedPet);
  } catch (error) {
    // Manejo de ID con formato inválido
    if (error.name === 'CastError') {
      return res.status(400).json({ mensaje: 'El ID proporcionado no es válido' });
    }

    // Manejo de errores de validación en la actualización
    if (error.name === 'ValidationError') {
      return res.status(400).json({ mensaje: 'Error de validación', error: error.message });
    }

    // Error genérico del servidor
    res.status(500).json({ mensaje: 'Error al actualizar la mascota', error: error.message });
  }
};

/**
 * deletePet - Elimina (libera) una mascota de la base de datos.
 * Busca por ID y elimina el documento, confirmando la acción al cliente.
 */
const deletePet = async (req, res) => {
  try {
    // Extraemos el ID de la mascota a eliminar
    const { id } = req.params;

    // Buscamos y eliminamos la mascota en una sola operación
    const deletedPet = await Pet.findByIdAndDelete(id);

    // Si no existía una mascota con ese ID, respondemos 404
    if (!deletedPet) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada para eliminar' });
    }

    // Confirmamos la eliminación con un mensaje descriptivo y los datos de la mascota eliminada
    res.status(200).json({
      mensaje: `La mascota "${deletedPet.name}" ha sido liberada exitosamente 🌈`,
      mascotaEliminada: deletedPet
    });
  } catch (error) {
    // Manejo de ID con formato inválido
    if (error.name === 'CastError') {
      return res.status(400).json({ mensaje: 'El ID proporcionado no es válido' });
    }

    // Error genérico del servidor
    res.status(500).json({ mensaje: 'Error al eliminar la mascota', error: error.message });
  }
};

// Exportamos todas las funciones del controlador para usarlas en las rutas
module.exports = {
  getAllPets,
  getPetById,
  createPet,
  updatePet,
  deletePet
};
