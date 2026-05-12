import { useState, useEffect } from 'react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  useScrollAnimation();

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div style={{ paddingTop: '72px' }}>
      {/* ── HERO CONTACT ── */}
      <section style={styles.heroSection}>
        <div style={styles.heroOverlay} />
        <div style={styles.heroContent} className="animate-on-scroll fade-up">
          <h1 style={styles.heroTitle}>
            <span style={styles.gradient}>Contáctanos</span>
          </h1>
          <p style={styles.heroDesc}>
            ¿Tienes preguntas, sugerencias o simplemente quieres saludar?
            Nos encantaría saber de ti.
          </p>
        </div>
      </section>

      {/* ── CONTACT CONTENT ── */}
      <section className="section-padding">
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>

          {/* Info */}
          <div className="animate-on-scroll fade-left">
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem' }}>
              Hablemos 💬
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
              PetVerso es un proyecto creado por Felipe Farías. Si quieres colaborar,
              reportar un bug o simplemente compartir tu experiencia, no dudes en escribir.
            </p>

            {/* Info Cards */}
            {[
              { icon: '📧', title: 'Email', value: 'petverso@gmail.com', desc: 'Respuesta en 24-48h' },
              { icon: '📍', title: 'Ubicación', value: 'Desarrollo Remoto', desc: 'Trabajamos desde cualquier lugar' },
              { icon: '⏰', title: 'Horario', value: 'Lun - Vie, 9am - 6pm', desc: 'Horario flexible' },
            ].map((item, i) => (
              <div key={i} style={styles.infoCard} className={`animate-on-scroll ${i % 2 === 0 ? 'fade-left' : 'fade-right'}`}>
                <div style={styles.infoIcon}>{item.icon}</div>
                <div>
                  <h4 style={{ fontWeight: 700, fontSize: '1rem' }}>{item.title}</h4>
                  <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '.95rem' }}>{item.value}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '.85rem', marginTop: '.15rem' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="animate-on-scroll fade-right">
            <div style={styles.formCard}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                ✉️ Envíanos un mensaje
              </h3>

              {sent && (
                <div style={styles.successMsg}>
                  ✅ ¡Mensaje enviado con éxito! Te responderemos pronto.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
                  <div className="form-group">
                    <label htmlFor="contact-name">Nombre</label>
                    <input id="contact-name" name="name" type="text" placeholder="Tu nombre"
                      value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Email</label>
                    <input id="contact-email" name="email" type="email" placeholder="tu@email.com"
                      value={form.email} onChange={handleChange} required />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject">Asunto</label>
                  <input id="contact-subject" name="subject" type="text" placeholder="¿Sobre qué quieres hablar?"
                    value={form.subject} onChange={handleChange} />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Mensaje</label>
                  <textarea id="contact-message" name="message" rows="5"
                    placeholder="Escribe tu mensaje aquí..."
                    value={form.message} onChange={handleChange} required
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '.5rem' }}>
                  Enviar Mensaje 🚀
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAP / CTA BANNER ── */}
      <section className="section-padding" style={{ paddingTop: 0 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="cta-banner animate-on-scroll fade-up">
            <div>
              <h2>🐾 ¿Listo para adoptar?</h2>
              <p>Crea tu primera mascota virtual y comienza tu aventura en PetVerso.</p>
            </div>
            <a href="/pets" className="btn btn-accent btn-lg">
              Ir a Mis Mascotas ✨
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  heroSection: {
    position: 'relative', height: '45vh', minHeight: '300px',
    backgroundImage: 'url(https://images.unsplash.com/photo-1535930749574-1399327ce78f?w=1920&q=80)',
    backgroundSize: 'cover', backgroundPosition: 'center',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  heroOverlay: {
    position: 'absolute', inset: 0,
    background: 'linear-gradient(180deg,rgba(7,7,14,0.5),rgba(7,7,14,0.85),var(--bg))',
  },
  heroContent: { position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 2rem' },
  heroTitle: { fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 900, marginBottom: '1rem' },
  gradient: {
    background: 'linear-gradient(135deg,var(--primary),var(--accent-light))',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
  },
  heroDesc: { color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '500px', margin: '0 auto' },
  infoCard: {
    display: 'flex', gap: '1rem', alignItems: 'flex-start',
    background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
    padding: '1.25rem', marginBottom: '1rem',
  },
  infoIcon: {
    width: 48, height: 48, borderRadius: 12, fontSize: '1.3rem', flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'linear-gradient(135deg,rgba(6,214,160,0.1),rgba(6,214,160,0.03))',
    border: '1px solid rgba(6,214,160,0.12)',
  },
  formCard: {
    background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
    padding: '2rem',
  },
  successMsg: {
    background: 'rgba(6,214,160,0.1)', color: 'var(--primary)', padding: '1rem',
    borderRadius: 'var(--radius-sm)', border: '1px solid rgba(6,214,160,0.2)',
    marginBottom: '1.5rem', fontWeight: 500, textAlign: 'center',
  },
};

export default Contact;
