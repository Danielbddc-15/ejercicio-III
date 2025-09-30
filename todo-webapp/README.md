# 📝 TODO WebApp - React Frontend

Aplicación web frontend desarrollada con React para gestionar tareas (TODOs). Parte del Ejercicio III.

## ✨ Características

- ✅ **Interfaz moderna**: Diseño limpio y responsivo
- ✅ **CRUD completo**: Crear, leer, actualizar y eliminar tareas
- ✅ **Estados visuales**: Marcar tareas como completadas
- ✅ **Edición inline**: Editar tareas directamente en la lista
- ✅ **Estadísticas**: Contador de tareas totales, pendientes y completadas
- ✅ **Responsive**: Funciona perfectamente en móviles y desktop
- ✅ **Manejo de errores**: Mensajes informativos para el usuario
- ✅ **Iconos**: Interfaz intuitiva con Lucide React

## 🛠️ Tecnologías

- **React 19**: Biblioteca principal
- **Vite**: Build tool y desarrollo
- **Axios**: Cliente HTTP para API
- **Lucide React**: Iconos SVG
- **CSS3**: Estilos modernos con variables CSS
- **ESLint**: Linting de código

## 🚀 Instalación y uso

### Prerequisitos
- Node.js >= 14.0.0
- npm o yarn
- Servidor de API ejecutándose (ver `../todo-server/`)

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Compilación

```bash
npm run build
```

### Preview de producción

```bash
npm run preview
```

## ⚙️ Configuración

### Variables de entorno

Crear un archivo `.env` basado en `.env.example`:

```bash
cp .env.example .env
```

Variables disponibles:

- `VITE_API_URL`: URL base de la API (default: http://localhost:3000)
- `VITE_APP_ENV`: Entorno de la aplicación

### Conexión con la API

La aplicación se conecta automáticamente con el servidor de API. Asegúrate de:

1. **Desarrollo**: El servidor local está ejecutándose en `http://localhost:3000`
2. **Producción**: Actualizar `VITE_API_URL` con la URL del servidor deployado

## 📁 Estructura del proyecto

```
src/
├── services/
│   └── api.js          # Servicios de API
├── App.jsx             # Componente principal
├── App.css             # Estilos principales
├── config.js           # Configuración de la app
└── main.jsx           # Punto de entrada
```

## 🎨 Interfaz de Usuario

### Funcionalidades principales

1. **Lista de tareas**: Vista de todas las tareas con estados
2. **Agregar tarea**: Formulario con título y descripción opcional
3. **Editar tarea**: Edición inline con botones de guardar/cancelar
4. **Completar tarea**: Checkbox para marcar como completada
5. **Eliminar tarea**: Botón de eliminación con confirmación
6. **Estadísticas**: Contadores en tiempo real

### Estados de la aplicación

- **Cargando**: Spinner mientras se obtienen los datos
- **Error**: Mensajes informativos de errores
- **Vacío**: Estado cuando no hay tareas
- **Lista**: Vista principal con todas las tareas

## 🔗 Integración con API

La aplicación consume los siguientes endpoints:

- `GET /todos` - Obtener todas las tareas
- `POST /todos` - Crear nueva tarea  
- `PUT /todos/:id` - Actualizar tarea
- `DELETE /todos/:id` - Eliminar tarea

## 📱 Responsive Design

- **Desktop**: Layout completo con sidebar de estadísticas
- **Tablet**: Layout adaptado para pantallas medianas
- **Mobile**: Layout optimizado para móviles (< 640px)

## 🚀 Deployment

### Variables de producción

Actualizar `.env` para producción:

```bash
VITE_API_URL=https://tu-servidor-api.render.com
```

### Build para producción

```bash
npm run build
```

Los archivos estáticos se generarán en `dist/` listos para deployment en:
- Vercel
- Netlify  
- GitHub Pages
- Cualquier hosting estático

## 🤝 Desarrollo

### Scripts disponibles

- `npm run dev`: Servidor de desarrollo
- `npm run build`: Build para producción
- `npm run preview`: Preview del build
- `npm run lint`: Linting de código

### Estándares de código

- ESLint configurado para React
- Prettier para formateo automático
- Convenciones de naming en camelCase
- Componentes funcionales con hooks+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
