import { useEffect } from 'react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const TEAM = [
  {
    name: 'Felipe Farías',
    role: 'Full Stack Developer',
    avatar: '/felipe-farias.jpg',
    bio: 'Desarrollador apasionado por crear experiencias digitales modernas. Especializado en React, Node.js y MongoDB.',
  },
];

const TIMELINE = [
  { icon: '💡', title: 'La Idea', desc: 'Nace el concepto de crear una plataforma interactiva para mascotas virtuales como proyecto fullstack.' },
  { icon: '⚙️', title: 'Backend', desc: 'Se construye la API REST con Express y MongoDB, implementando CRUD completo con validaciones.' },
  { icon: '🎨', title: 'Frontend', desc: 'Se desarrolla la interfaz con React y Vite, con diseño oscuro premium y animaciones fluidas.' },
  { icon: '🚀', title: 'Lanzamiento', desc: 'PetVerso se lanza como una experiencia completa para adoptar y cuidar mascotas digitales.' },
];

const VALUES = [
  { icon: '❤️', title: 'Pasión', desc: 'Cada línea de código está escrita con dedicación y amor por el desarrollo.' },
  { icon: '🧠', title: 'Innovación', desc: 'Usamos tecnologías modernas para ofrecer la mejor experiencia posible.' },
  { icon: '🤝', title: 'Comunidad', desc: 'Proyecto open source para que cualquiera pueda aprender y contribuir.' },
  { icon: '🌱', title: 'Crecimiento', desc: 'Siempre buscamos mejorar, aprender nuevas herramientas y evolucionar.' },
];

function About() {
  useScrollAnimation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ paddingTop: '72px' }}>
      {/* ── HERO ABOUT ── */}
      <section style={styles.heroAbout}>
        <div style={styles.heroAboutOverlay} />
        <div style={styles.heroAboutContent} className="animate-on-scroll fade-up">
          <h1 style={styles.heroTitle}>Sobre <span style={styles.gradient}>PetVerso</span></h1>
          <p style={styles.heroDesc}>
            Conoce la historia, el equipo y los valores detrás de tu plataforma
            favorita de mascotas virtuales.
          </p>
        </div>
      </section>

      {/* ── NUESTRA HISTORIA ── */}
      <section className="section-padding">
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title animate-on-scroll fade-up">Nuestra Historia</h2>
            <p className="section-subtitle animate-on-scroll fade-up" style={{ margin: '0 auto' }}>
              El camino desde una idea hasta una plataforma completa.
            </p>
          </div>

          <div style={styles.timeline}>
            {TIMELINE.map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll ${i % 2 === 0 ? 'fade-left' : 'fade-right'}`}
                style={styles.timelineItem}
              >
                <div style={styles.timelineIcon}>{item.icon}</div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '.4rem' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '.93rem', lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALORES ── */}
      <section style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="section-padding" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title animate-on-scroll fade-up">Nuestros Valores</h2>
            <p className="section-subtitle animate-on-scroll fade-up" style={{ margin: '0 auto' }}>
              Los pilares que guían el desarrollo de PetVerso.
            </p>
          </div>
          <div className="features-grid">
            {VALUES.map((v, i) => (
              <div key={i} className={`feature-card animate-on-scroll ${i % 2 === 0 ? 'fade-left' : 'fade-right'}`}>
                <div className="icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EQUIPO ── */}
      <section className="section-padding">
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title animate-on-scroll fade-up">El Creador</h2>
            <p className="section-subtitle animate-on-scroll fade-up" style={{ margin: '0 auto' }}>
              La persona detrás de PetVerso.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {TEAM.map((member, i) => (
              <div key={i} className="card animate-on-scroll fade-up" style={styles.teamCard}>
                <div style={styles.teamAvatar}>
                  <img src={member.avatar} alt={member.name} style={styles.teamImg} />
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: '1rem' }}>{member.name}</h3>
                <span style={styles.teamRole}>{member.role}</span>
                <p style={{ color: 'var(--text-muted)', fontSize: '.93rem', lineHeight: 1.7, marginTop: '.75rem' }}>
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECNOLOGÍAS ── */}
      <section className="mini-banner">
        <h2 className="section-title animate-on-scroll fade-up" style={{ textAlign: 'center' }}>
          Stack Tecnológico
        </h2>
        <div className="stat-grid animate-on-scroll fade-up" style={{ marginTop: '2rem' }}>
          {[
            { number: '⚛️', label: 'React 18' },
            { number: '⚡', label: 'Vite 5' },
            { number: '🟢', label: 'Node.js' },
            { number: '🍃', label: 'MongoDB' },
            { number: '🚂', label: 'Express' },
          ].map((s, i) => (
            <div className="stat" key={i}>
              <div style={{ fontSize: '2.4rem' }}>{s.number}</div>
              <div className="stat-label" style={{ marginTop: '.5rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const styles = {
  heroAbout: {
    position: 'relative', height: '50vh', minHeight: '340px',
    backgroundImage: 'url(https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1920&q=80)',
    backgroundSize: 'cover', backgroundPosition: 'center',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  heroAboutOverlay: {
    position: 'absolute', inset: 0,
    background: 'linear-gradient(180deg,rgba(7,7,14,0.5),rgba(7,7,14,0.85),var(--bg))',
  },
  heroAboutContent: {
    position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 2rem',
  },
  heroTitle: { fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, marginBottom: '1rem' },
  gradient: {
    background: 'linear-gradient(135deg,var(--primary),var(--accent-light))',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
  },
  heroDesc: { color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '520px', margin: '0 auto' },
  timeline: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: '1.5rem',
  },
  timelineItem: {
    background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
    padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start',
  },
  timelineIcon: {
    width: 48, height: 48, borderRadius: 12, fontSize: '1.4rem',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    background: 'linear-gradient(135deg,rgba(6,214,160,0.1),rgba(6,214,160,0.03))',
    border: '1px solid rgba(6,214,160,0.12)',
  },
  teamCard: {
    textAlign: 'center', maxWidth: 380, padding: '2.5rem 2rem',
  },
  teamAvatar: {
    width: 110, height: 110, borderRadius: '50%', overflow: 'hidden', margin: '0 auto',
    border: '3px solid var(--primary)', boxShadow: '0 0 20px var(--primary-glow)',
  },
  teamImg: { width: '100%', height: '100%', objectFit: 'cover' },
  teamRole: {
    color: 'var(--primary)', fontSize: '.9rem', fontWeight: 600,
  },
};

export default About;
