import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const SLIDES = [
  'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=1920&q=80',
  'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=1920&q=80',
  'https://images.unsplash.com/photo-1452857297128-d9c29adba80b?w=1920&q=80',
  'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=1920&q=80',
];

function Home() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  useScrollAnimation();

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* ── HERO CAROUSEL ── */}
      <section className="hero" id="hero">
        <div className="hero-slides">
          {SLIDES.map((url, i) => (
            <div
              key={i}
              className={`hero-slide${i === current ? ' active' : ''}`}
              style={{ backgroundImage: `url(${url})` }}
            />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Cuida a tus <span>Mascotas Virtuales</span></h1>
          <p>
            Crea compañeros digitales únicos, gestiona su ánimo y dales todo el amor que merecen.
            Tu refugio virtual de mascotas te espera.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/pets')}>
              🐶 Comenzar Ahora
            </button>
            <a className="btn btn-outline btn-lg" href="#features">Descubrir Más</a>
          </div>
        </div>
        <div className="hero-dots">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`hero-dot${i === current ? ' active' : ''}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="section-padding">
        <div className="cta-banner animate-on-scroll fade-up">
          <div>
            <h2>🚀 Tu refugio digital de mascotas</h2>
            <p>
              Con PetVerso puedes adoptar mascotas virtuales, darles nombre,
              personalizar su especie y monitorear su estado emocional en tiempo real.
            </p>
          </div>
          <button className="btn btn-accent btn-lg" onClick={() => navigate('/pets')}>
            Adoptar Ahora ✨
          </button>
        </div>
      </section>

      {/* ── FEATURE CARDS ── */}
      <section className="section-padding" id="features" style={{ paddingTop: 0 }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="section-title animate-on-scroll fade-up">¿Qué puedes hacer?</h2>
          <p className="section-subtitle animate-on-scroll fade-up" style={{ margin: '0 auto' }}>
            Explora las funcionalidades de PetVerso para gestionar a tus mascotas virtuales.
          </p>
        </div>
        <div className="features-grid">
          {[
            { icon: '🐾', title: 'Crea Mascotas', desc: 'Registra nuevas mascotas virtuales con nombre, especie, edad y estado de ánimo personalizado.' },
            { icon: '😊', title: 'Gestiona Emociones', desc: 'Cambia el estado de ánimo de tus mascotas entre feliz, triste, emocionado, cansado y hambriento.' },
            { icon: '📡', title: 'API REST Completa', desc: 'Backend con Express y MongoDB que soporta operaciones CRUD completas sobre tus mascotas.' },
            { icon: '⚡', title: 'Tiempo Real', desc: 'Interfaz React con Vite que refleja los cambios al instante sin recargar la página.' },
            { icon: '🎨', title: 'Diseño Moderno', desc: 'Interfaz con dark mode, animaciones suaves y diseño responsive para cualquier dispositivo.' },
            { icon: '🌈', title: 'Libera con Amor', desc: 'Cuando una mascota cumple su ciclo, puedes liberarla al arcoíris con un solo click.' },
          ].map((f, i) => (
            <div key={i} className={`feature-card animate-on-scroll ${i % 2 === 0 ? 'fade-left' : 'fade-right'}`}>
              <div className="icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MINI BANNER (STATS) ── */}
      <section className="mini-banner">
        <h2 className="section-title animate-on-scroll fade-up" style={{ textAlign: 'center' }}>
          PetVerso en números
        </h2>
        <div className="stat-grid animate-on-scroll fade-up">
          {[
            { number: '5', label: 'Estados de ánimo' },
            { number: '∞', label: 'Mascotas posibles' },
            { number: '24/7', label: 'API disponible' },
            { number: '100%', label: 'Open Source' },
          ].map((s, i) => (
            <div className="stat" key={i}>
              <div className="stat-number">{s.number}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SOBRE NOSOTROS (preview) ── */}
      <section className="section-padding" id="about">
        <div className="about">
          <div className="about-image animate-on-scroll fade-left">
            <img
              src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&q=80"
              alt="Gatito adorable mirando a cámara"
            />
          </div>
          <div className="about-text animate-on-scroll fade-right">
            <h2>Sobre PetVerso</h2>
            <p>
              PetVerso nació como un proyecto para demostrar cómo construir una
              aplicación fullstack moderna, combinando un backend robusto con Express
              y MongoDB con una interfaz visual atractiva en React.
            </p>
            <p>
              Cada mascota virtual tiene su propia personalidad representada por su
              estado de ánimo. La idea es crear un espacio donde la tecnología y la
              creatividad se encuentren.
            </p>
            <p style={{ fontWeight: 600, color: 'var(--primary)' }}>
              — Desarrollado por Felipe Farías
            </p>
            <div className="about-tags">
              {['React', 'Vite', 'Express', 'MongoDB', 'Node.js', 'Axios'].map((t) => (
                <span className="about-tag" key={t}>{t}</span>
              ))}
            </div>
            <button className="btn btn-primary" style={{ marginTop: '1.5rem' }} onClick={() => navigate('/about')}>
              Conocer más →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
