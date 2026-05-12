// Importamos axios para realizar peticiones HTTP al backend
import axios from 'axios';

// Creamos una instancia de axios con configuración base
// baseURL '/api' se combina con el proxy de Vite para redirigir al backend (localhost:3000)
// Esto evita escribir la URL completa en cada petición y facilita cambiar el backend en producción
const api = axios.create({
  baseURL: '/api' // Todas las peticiones empezarán con /api (ej: /api/pets)
});

/**
 * fetchPets - Obtiene todas las mascotas desde el endpoint GET /api/pets.
 * Retorna el array de mascotas contenido en response.data.
 */
export const fetchPets = async () => {
  try {
    // Realizamos la petición GET al endpoint de mascotas
    const response = await api.get('/pets');
    // axios envuelve la respuesta; los datos están en response.data
    return response.data;
  } catch (error) {
    // Propagamos el error para que el hook o componente lo maneje
    console.error('Error al obtener mascotas:', error);
    throw error;
  }
};

/**
 * fetchPetById - Obtiene una mascota específica por su ID.
 * Consume el endpoint GET /api/pets/:id.
 * @param {string} id - ID de MongoDB de la mascota
 */
export const fetchPetById = async (id) => {
  try {
    // Interpolamos el ID en la URL para buscar la mascota específica
    const response = await api.get(`/pets/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al obtener la mascota con ID ${id}:`, error);
    throw error;
  }
};

/**
 * createPet - Crea una nueva mascota enviando sus datos al backend.
 * Consume el endpoint POST /api/pets con el body de datos.
 * @param {Object} data - Datos de la mascota { name, species, mood, age }
 */
export const createPet = async (data) => {
  try {
    // Enviamos los datos en el body de la petición POST
    const response = await api.post('/pets', data);
    return response.data;
  } catch (error) {
    console.error('Error al crear la mascota:', error);
    throw error;
  }
};

/**
 * updatePet - Actualiza los datos de una mascota existente.
 * Consume el endpoint PUT /api/pets/:id con los datos actualizados.
 * @param {string} id - ID de la mascota a actualizar
 * @param {Object} data - Datos a actualizar (puede ser parcial)
 */
export const updatePet = async (id, data) => {
  try {
    // PUT envía los datos actualizados al endpoint con el ID correspondiente
    const response = await api.put(`/pets/${id}`, data);
    return response.data;
  } catch (error) {
    console.error(`Error al actualizar la mascota con ID ${id}:`, error);
    throw error;
  }
};

/**
 * deletePet - Elimina (libera) una mascota por su ID.
 * Consume el endpoint DELETE /api/pets/:id.
 * @param {string} id - ID de la mascota a eliminar
 */
export const deletePet = async (id) => {
  try {
    // DELETE solo necesita el ID; no envía body
    const response = await api.delete(`/pets/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al eliminar la mascota con ID ${id}:`, error);
    throw error;
  }
};
