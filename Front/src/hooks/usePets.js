// Importamos los hooks de React necesarios para manejar estado y efectos secundarios
import { useState, useEffect } from 'react';

// Importamos las funciones del servicio API para comunicarnos con el backend
import { fetchPets, createPet, updatePet, deletePet } from '../services/api';

/**
 * usePets - Hook personalizado que encapsula toda la lógica de gestión de mascotas.
 *
 * Centraliza el estado (pets, loading, error) y las operaciones CRUD,
 * manteniendo los componentes limpios y enfocados en la presentación.
 *
 * @returns {Object} - Estado y funciones para gestionar mascotas
 */
const usePets = () => {
  // Estado que almacena el array de mascotas obtenidas del backend
  const [pets, setPets] = useState([]);

  // Estado que indica si se está cargando datos (para mostrar spinner)
  const [loading, setLoading] = useState(true);

  // Estado que almacena mensajes de error para mostrar al usuario
  const [error, setError] = useState(null);

  /**
   * loadPets - Carga todas las mascotas desde el backend.
   * Actualiza los estados de loading y error según el resultado.
   */
  const loadPets = async () => {
    try {
      // Activamos el indicador de carga antes de la petición
      setLoading(true);
      // Limpiamos cualquier error previo
      setError(null);
      // Obtenemos las mascotas del backend
      const data = await fetchPets();
      // Actualizamos el estado con las mascotas recibidas
      setPets(data);
    } catch (err) {
      // Si falla, guardamos el mensaje de error para mostrarlo en la UI
      setError('Error al cargar las mascotas. ¿Está el servidor corriendo?');
      console.error('Error en loadPets:', err);
    } finally {
      // Desactivamos el indicador de carga sin importar si fue éxito o error
      setLoading(false);
    }
  };

  /**
   * addPet - Crea una nueva mascota y la añade al estado local.
   * @param {Object} petData - Datos de la nueva mascota
   */
  const addPet = async (petData) => {
    try {
      // Enviamos los datos al backend para crear la mascota
      const newPet = await createPet(petData);
      // Añadimos la mascota creada al estado local sin recargar todo
      // Esto mejora el rendimiento al evitar una petición GET adicional
      setPets((prevPets) => [...prevPets, newPet]);
      // Retornamos la mascota creada por si el componente necesita la info
      return newPet;
    } catch (err) {
      setError('Error al crear la mascota');
      console.error('Error en addPet:', err);
      throw err;
    }
  };

  /**
   * editPet - Actualiza los datos de una mascota existente.
   * @param {string} id - ID de la mascota a actualizar
   * @param {Object} petData - Datos actualizados
   */
  const editPet = async (id, petData) => {
    try {
      // Enviamos la actualización al backend
      const updatedPet = await updatePet(id, petData);
      // Actualizamos la mascota en el estado local reemplazando la que coincide por ID
      // map() recorre el array y solo modifica la mascota con el ID correcto
      setPets((prevPets) =>
        prevPets.map((pet) => (pet._id === id ? updatedPet : pet))
      );
      return updatedPet;
    } catch (err) {
      setError('Error al actualizar la mascota');
      console.error('Error en editPet:', err);
      throw err;
    }
  };

  /**
   * removePet - Elimina una mascota del backend y del estado local.
   * @param {string} id - ID de la mascota a eliminar
   */
  const removePet = async (id) => {
    try {
      // Eliminamos la mascota del backend
      await deletePet(id);
      // Filtramos la mascota eliminada del estado local
      // filter() crea un nuevo array sin la mascota con el ID eliminado
      setPets((prevPets) => prevPets.filter((pet) => pet._id !== id));
    } catch (err) {
      setError('Error al eliminar la mascota');
      console.error('Error en removePet:', err);
      throw err;
    }
  };

  // useEffect se ejecuta al montar el componente que usa este hook
  // Carga automáticamente las mascotas la primera vez
  useEffect(() => {
    loadPets();
  }, []); // Array vacío = solo se ejecuta una vez al montar

  // Retornamos el estado y las funciones para que los componentes las utilicen
  return {
    pets,       // Array de mascotas
    loading,    // Boolean: ¿está cargando?
    error,      // String | null: mensaje de error si hay
    loadPets,   // Función: recargar mascotas
    addPet,     // Función: crear mascota
    editPet,    // Función: actualizar mascota
    removePet   // Función: eliminar mascota
  };
};

// Exportamos el hook para usarlo en los componentes de la página Pets
export default usePets;
