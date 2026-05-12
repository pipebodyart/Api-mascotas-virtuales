import usePets from '../../hooks/usePets';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import PetCard from './PetCard';
import PetForm from './PetForm';

function Pets() {
  const { pets, loading, error, addPet, editPet, removePet } = usePets();

  const handleUpdateMood = async (pet) => {
    const moods = ['feliz', 'triste', 'emocionado', 'cansado', 'hambriento'];
    const nextMood = moods[(moods.indexOf(pet.mood) + 1) % moods.length];
    await editPet(pet._id, { mood: nextMood });
  };

  if (loading) return <div style={{ paddingTop: '6rem' }}><LoadingSpinner /></div>;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '6rem 2rem 4rem' }}>
      <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '.5rem' }}>
        🐾 Mis Mascotas
      </h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.05rem' }}>
        Crea nuevas mascotas y gestiona las existentes
      </p>

      {error && <div className="error-message">{error}</div>}

      <PetForm onAddPet={addPet} />

      {pets.length === 0 ? (
        <div className="empty-message">
          <p style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🦴</p>
          <p>No tienes mascotas todavía.</p>
          <p style={{ fontSize: '.95rem' }}>¡Crea tu primera mascota con el formulario de arriba!</p>
        </div>
      ) : (
        <div className="pets-grid">
          {pets.map((pet) => (
            <PetCard
              key={pet._id}
              pet={pet}
              onDelete={() => removePet(pet._id)}
              onUpdateMood={() => handleUpdateMood(pet)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Pets;
