# TODO Server API

Servidor Node.js con Express para gestionar tareas (TODOs).

## Características

- ✅ Crear tareas
- ✅ Listar todas las tareas
- ✅ Obtener tarea por ID
- ✅ Actualizar tareas
- ✅ Eliminar tareas
- ✅ CORS habilitado
- ✅ Validación de datos
- ✅ Manejo de errores

## Instalación

```bash
npm install
```

## Uso

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

El servidor correrá en `http://localhost:3000`

## Endpoints de la API

### GET /todos
Lista todas las tareas.

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Título de la tarea",
      "description": "Descripción opcional",
      "completed": false,
      "createdAt": "2023-01-01T00:00:00.000Z",
      "updatedAt": "2023-01-01T00:00:00.000Z"
    }
  ],
  "message": "Tareas obtenidas exitosamente"
}
```

### GET /todos/:id
Obtiene una tarea específica por ID.

### POST /todos
Crea una nueva tarea.

**Body:**
```json
{
  "title": "Título requerido",
  "description": "Descripción opcional"
}
```

### PUT /todos/:id
Actualiza una tarea existente.

**Body:**
```json
{
  "title": "Nuevo título",
  "description": "Nueva descripción",
  "completed": true
}
```

### DELETE /todos/:id
Elimina una tarea por ID.

## Health Check

### GET /health
Verifica el estado del servidor.

## Estructura de datos

Cada TODO tiene la siguiente estructura:
```json
{
  "id": "string (UUID)",
  "title": "string (requerido)",
  "description": "string (opcional)",
  "completed": "boolean",
  "createdAt": "string (ISO date)",
  "updatedAt": "string (ISO date)"
}
```

## Tecnologías utilizadas

- Node.js
- Express.js
- CORS
- UUID para IDs únicos