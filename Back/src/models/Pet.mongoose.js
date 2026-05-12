// Importamos mongoose para definir el esquema y modelo de datos
const mongoose = require('mongoose');

/**
 * petSchema - Define la estructura de datos de una mascota virtual en MongoDB.
 *
 * Cada campo incluye validaciones específicas para garantizar la integridad
 * de los datos almacenados. Mongoose aplica estas validaciones automáticamente
 * antes de guardar un documento.
 */
const petSchema = new mongoose.Schema({
  // Nombre de la mascota - obligatorio porque toda mascota necesita identificarse
  // trim elimina espacios al inicio y final para mantener datos limpios
  name: {
    type: String,       // Tipo texto para almacenar el nombre
    required: [true, 'El nombre de la mascota es obligatorio'], // Mensaje personalizado si falta
    trim: true          // Elimina espacios innecesarios al guardar
  },

  // Especie de la mascota (ej: "Gato", "Perro", "Dragón") - obligatorio
  // Necesitamos saber qué tipo de criatura es para personalizar la experiencia
  species: {
    type: String,       // Tipo texto para la especie
    required: [true, 'La especie de la mascota es obligatoria'], // No se puede crear sin especie
    trim: true          // Limpia espacios sobrantes automáticamente
  },

  // Estado de ánimo actual de la mascota - define cómo se siente
  // Usamos enum para limitar los valores posibles y mantener consistencia
  // El valor por defecto es "feliz" porque las mascotas nuevas llegan contentas
  mood: {
    type: String,       // Tipo texto para el estado de ánimo
    default: 'feliz',   // Valor inicial: las mascotas nuevas están felices
    enum: {
      values: ['feliz', 'triste', 'emocionado', 'cansado', 'hambriento'], // Solo estos valores son válidos
      message: 'El estado de ánimo "{VALUE}" no es válido. Usa: feliz, triste, emocionado, cansado o hambriento'
    }
  },

  // Edad de la mascota en años - obligatoria y no puede ser negativa
  // min: 0 evita que se registren edades inválidas
  age: {
    type: Number,       // Tipo numérico para la edad
    required: [true, 'La edad de la mascota es obligatoria'], // Toda mascota tiene una edad
    min: [0, 'La edad no puede ser negativa'] // Validación: no se permiten valores negativos
  },

  // Fecha de creación del registro - se genera automáticamente
  // Esto nos permite saber cuándo se registró cada mascota en el sistema
  createdAt: {
    type: Date,         // Tipo fecha para el momento de creación
    default: Date.now   // Se asigna la fecha/hora actual automáticamente al crear
  }
});

// Creamos el modelo "Pet" a partir del esquema definido
// Mongoose generará automáticamente la colección "pets" en MongoDB (pluraliza el nombre)
const Pet = mongoose.model('Pet', petSchema);

// Exportamos el modelo para usarlo en los controladores (CRUD)
module.exports = Pet;
