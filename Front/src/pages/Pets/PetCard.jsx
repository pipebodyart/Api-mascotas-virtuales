import { getMoodEmoji, formatAge } from '../../utils/helpers';

function PetCard({ pet, onDelete, onUpdateMood }) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '2.8rem' }}>{getMoodEmoji(pet.mood)}</span>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{pet.name}</h3>
          <span style={{ fontSize: '.85rem', color: 'var(--text-muted)' }}>{pet.species}</span>
        </div>
      </div>

      <div style={{
        display: 'flex', gap: '1rem', background: 'var(--bg-light)',
        borderRadius: 'var(--radius-sm)', padding: '.75rem 1rem'
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.05em' }}>Ánimo</div>
          <div style={{ fontWeight: 600, marginTop: '.2rem' }}>{getMoodEmoji(pet.mood)} {pet.mood}</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.05em' }}>Edad</div>
          <div style={{ fontWeight: 600, marginTop: '.2rem' }}>{formatAge(pet.age)}</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '.75rem' }}>
        <button className="btn btn-secondary" onClick={onUpdateMood} style={{ flex: 1, fontSize: '.85rem' }}>
          🔄 Cambiar ánimo
        </button>
        <button className="btn btn-danger" onClick={onDelete} style={{ flex: 1, fontSize: '.85rem' }}>
          Liberar 🌈
        </button>
      </div>
    </div>
  );
}

export default PetCard;
