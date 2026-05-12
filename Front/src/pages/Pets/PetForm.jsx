// Importamos useState para manejar el estado del formulario controlado
import { useState } from 'react';

/**
 * PetForm - Formulario controlado para crear nuevas mascotas.
 * @param {Function} props.onAddPet - Función del hook usePets para crear la mascota
 */
function PetForm({ onAddPet }) {
  // Estado para cada campo del formulario
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [mood, setMood] = useState('feliz');
  const [age, setAge] = useState('');
  const [submitting, setSubmitting] = useState(false);

  /**
   * handleSubmit - Maneja el envío del formulario.
   * Valida campos obligatorios, llama a onAddPet y resetea el formulario.
   */
  const handleSubmit = async (e) => {
    // Evitamos que el formulario recargue la página
    e.preventDefault();

    // Validación: no enviar si name o species están vacíos
    if (!name.trim() || !species.trim()) return;

    // Validación: la edad debe ser un número válido >= 0
    const ageNum = Number(age);
    if (isNaN(ageNum) || ageNum < 0) return;

    try {
      setSubmitting(true);
      // Enviamos los datos al backend a través del hook
      await onAddPet({ name: name.trim(), species: species.trim(), mood, age: ageNum });

      // Reseteamos el formulario tras crear exitosamente
      setName('');
      setSpecies('');
      setMood('feliz');
      setAge('');
    } catch (err) {
      console.error('Error al crear mascota:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.formTitle}>➕ Nueva Mascota</h2>

      <div style={styles.grid}>
        {/* Campo: Nombre */}
        <div className="form-group">
          <label htmlFor="pet-name">Nombre</label>
          <input
            id="pet-name"
            type="text"
            placeholder="Ej: Luna"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Campo: Especie */}
        <div className="form-group">
          <label htmlFor="pet-species">Especie</label>
          <input
            id="pet-species"
            type="text"
            placeholder="Ej: Gato"
            value={species}
            onChange={(e) => setSpecies(e.target.value)}
            required
          />
        </div>

        {/* Campo: Estado de ánimo (select con enum) */}
        <div className="form-group">
          <label htmlFor="pet-mood">Estado de ánimo</label>
          <select
            id="pet-mood"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
          >
            <option value="feliz">😊 Feliz</option>
            <option value="triste">😢 Triste</option>
            <option value="emocionado">🤩 Emocionado</option>
            <option value="cansado">😴 Cansado</option>
            <option value="hambriento">🍽️ Hambriento</option>
          </select>
        </div>

        {/* Campo: Edad */}
        <div className="form-group">
          <label htmlFor="pet-age">Edad (años)</label>
          <input
            id="pet-age"
            type="number"
            min="0"
            placeholder="Ej: 3"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Botón de envío */}
      <button
        type="submit"
        className="btn btn-primary"
        style={styles.submitBtn}
        disabled={submitting || !name.trim() || !species.trim()}
      >
        {submitting ? '⏳ Creando...' : '🐾 Crear Mascota'}
      </button>
    </form>
  );
}

const styles = {
  form: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '1.5rem',
    marginBottom: '2rem',
  },
  formTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    marginBottom: '1.25rem',
    color: 'var(--text)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '0.75rem',
  },
  submitBtn: {
    marginTop: '1rem',
    width: '100%',
  },
};

export default PetForm;
