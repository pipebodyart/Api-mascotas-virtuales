/**
 * getMoodEmoji - Retorna un emoji según el estado de ánimo.
 * @param {string} mood - Estado de ánimo
 * @returns {string} - Emoji correspondiente
 */
export const getMoodEmoji = (mood) => {
  const moodEmojis = {
    feliz: '😊',
    triste: '😢',
    emocionado: '🤩',
    cansado: '😴',
    hambriento: '🍽️'
  };
  return moodEmojis[mood] || '❓';
};

/**
 * formatAge - Formatea la edad en texto legible.
 * @param {number} age - Edad en años
 * @returns {string} - Texto formateado
 */
export const formatAge = (age) => {
  if (age === 1) return '1 año';
  return `${age} años`;
};
