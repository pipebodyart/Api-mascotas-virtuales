// Importamos React para poder usar JSX
import React from 'react';

// Importamos createRoot, la API moderna de React 18 para montar la aplicación
import ReactDOM from 'react-dom/client';

// Importamos BrowserRouter para habilitar la navegación por rutas en el navegador
import { BrowserRouter } from 'react-router-dom';

// Importamos el componente raíz de la aplicación
import App from './App';

// Importamos los estilos globales que aplican a toda la aplicación
import './assets/styles/global.css';

// Creamos la raíz de React en el elemento con id="root" del HTML
// StrictMode activa comprobaciones adicionales durante el desarrollo
// BrowserRouter envuelve la app para que React Router funcione en toda la aplicación
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
