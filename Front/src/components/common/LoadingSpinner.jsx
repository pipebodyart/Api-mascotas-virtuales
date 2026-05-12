/**
 * LoadingSpinner - Componente de carga accesible.
 * Muestra un spinner animado con CSS puro mientras se cargan datos.
 */
function LoadingSpinner() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem 0' }}>
      {/* Spinner animado con clase CSS definida en global.css */}
      <div className="spinner" role="status" aria-label="Cargando contenido"></div>
      {/* Texto de carga para contexto visual */}
      <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
        Cargando mascotas...
      </p>
    </div>
  );
}

export default LoadingSpinner;
