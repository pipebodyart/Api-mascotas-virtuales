# 🐾 Mascotas Virtuales API

API REST completa para gestionar mascotas virtuales. Monorepo con **backend Express/MongoDB** y **frontend React + Vite**.

---

## 📋 Requisitos previos

- **Node.js 18+** — [Descargar aquí](https://nodejs.org)
- **MongoDB** corriendo localmente en `mongodb://127.0.0.1:27017`
- **npm** (viene incluido con Node.js)

---

## ⚡ Instalación rápida

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd mascotas-virtuales-api

# Instalar todas las dependencias (raíz + backend + frontend)
npm run install:all
```

---

## 🚀 Ejecutar en desarrollo

```bash
# Opción 1: Desde npm (recomendado en Windows)
npm start

# Opción 2: Con el script shell (Linux/Mac)
chmod +x start-dev.sh && ./start-dev.sh
```

Esto arrancará:
- 📡 **Backend** en `http://localhost:3000`
- 🌐 **Frontend** en `http://localhost:5173`

---

## 📡 Endpoints de la API

| Método   | Ruta             | Descripción                        |
|----------|------------------|------------------------------------|
| `GET`    | `/api/pets`      | Obtener todas las mascotas         |
| `GET`    | `/api/pets/:id`  | Obtener una mascota por su ID      |
| `POST`   | `/api/pets`      | Crear una nueva mascota            |
| `PUT`    | `/api/pets/:id`  | Actualizar una mascota existente   |
| `DELETE` | `/api/pets/:id`  | Eliminar (liberar) una mascota     |

### Ejemplo de body para POST/PUT

```json
{
  "name": "Luna",
  "species": "Gato",
  "mood": "feliz",
  "age": 3
}
```

### Valores permitidos para `mood`

`"feliz"` | `"triste"` | `"emocionado"` | `"cansado"` | `"hambriento"`

---

## 📁 Estructura del proyecto

```
mascotas-virtuales-api/
├── Back/                          # Servidor backend (Express + MongoDB)
│   ├── src/
│   │   ├── controllers/
│   │   │   └── petController.js   # Lógica de negocio para mascotas
│   │   ├── database/
│   │   │   └── mongoose.js        # Conexión a MongoDB
│   │   ├── middlewares/
│   │   │   └── errorHandler.js    # Middleware global de errores
│   │   ├── models/
│   │   │   └── Pet.mongoose.js    # Esquema/modelo de mascota
│   │   ├── routes/
│   │   │   └── pet.routes.js      # Rutas REST de mascotas
│   │   ├── app.js                 # Configuración de Express
│   │   └── server.js              # Punto de entrada del servidor
│   ├── .env.example               # Variables de entorno de ejemplo
│   └── package.json
│
├── Front/                         # Cliente frontend (React + Vite)
│   ├── public/
│   ├── src/
│   │   ├── assets/styles/
│   │   │   └── global.css         # Estilos globales y variables CSS
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   └── LoadingSpinner.jsx
│   │   │   └── layout/
│   │   │       └── Navbar.jsx
│   │   ├── hooks/
│   │   │   └── usePets.js         # Hook personalizado para mascotas
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   │   └── index.jsx      # Página de inicio
│   │   │   └── Pets/
│   │   │       ├── index.jsx      # Página principal de mascotas
│   │   │       ├── PetCard.jsx    # Tarjeta individual de mascota
│   │   │       └── PetForm.jsx    # Formulario de creación
│   │   ├── services/
│   │   │   └── api.js             # Cliente HTTP (axios)
│   │   ├── utils/
│   │   │   └── helpers.js         # Funciones auxiliares
│   │   ├── router/
│   │   │   └── index.jsx          # Configuración de rutas
│   │   ├── App.jsx                # Componente raíz
│   │   └── main.jsx               # Punto de entrada React
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── start-dev.sh                   # Script de inicio para desarrollo
├── package.json                   # Package raíz del monorepo
└── README.md                      # Este archivo
```

---

## 🛠️ Tecnologías

- **Backend:** Node.js, Express, Mongoose, MongoDB
- **Frontend:** React 18, Vite, React Router DOM, Axios
- **Monorepo:** Concurrently para ejecutar ambos servidores

---

## 📄 Licencia

MIT © 2026
