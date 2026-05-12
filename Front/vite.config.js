// Importamos defineConfig de Vite para tener autocompletado de opciones
import { defineConfig } from 'vite';

// Importamos el plugin de React para que Vite pueda procesar JSX y fast refresh
import react from '@vitejs/plugin-react';

// Configuración de Vite para el proyecto frontend
export default defineConfig({
  // Registramos el plugin de React que habilita JSX, fast refresh y optimizaciones
  plugins: [react()],

  // Configuración del servidor de desarrollo
  server: {
    // Puerto donde correrá el frontend en desarrollo
    port: 5173,

    // Proxy para redirigir las peticiones /api al backend Express
    // Esto evita problemas de CORS en desarrollo y permite usar rutas relativas
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // El backend Express corre en el puerto 3000
        changeOrigin: true               // Cambia el header Origin para que el backend lo acepte
      }
    }
  }
});
