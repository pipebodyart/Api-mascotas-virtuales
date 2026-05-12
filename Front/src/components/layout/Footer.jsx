function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">🐾 PetVerso</div>
          <p className="footer-desc">
            Plataforma de mascotas virtuales donde puedes crear, cuidar y gestionar
            a tus compañeros digitales. Construido con amor y tecnología moderna.
          </p>
        </div>
        <div>
          <h4 className="footer-title">Navegación</h4>
          <div className="footer-links">
            <a href="/">Inicio</a>
            <a href="/pets">Mis Mascotas</a>
            <a href="/about">Sobre Nosotros</a>
            <a href="/contact">Contacto</a>
          </div>
        </div>
        <div>
          <h4 className="footer-title">Tecnologías</h4>
          <div className="footer-links">
            <a href="https://react.dev" target="_blank" rel="noreferrer">React</a>
            <a href="https://vitejs.dev" target="_blank" rel="noreferrer">Vite</a>
            <a href="https://expressjs.com" target="_blank" rel="noreferrer">Express</a>
            <a href="https://www.mongodb.com" target="_blank" rel="noreferrer">MongoDB</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} PetVerso. Todos los derechos reservados.</p>
        <p>Creado con 💚 por <span>Felipe Farías</span></p>
      </div>
    </footer>
  );
}

export default Footer;
