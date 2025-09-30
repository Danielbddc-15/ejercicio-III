# 🚀 Guía de Deployment - TODO API

Este proyecto está configurado para deployarse en múltiples plataformas gratuitas:

## ✅ Render (Recomendado - Gratuito)

### Pasos para deployment en Render:

1. **Crear cuenta**: [render.com](https://render.com)
2. **Conectar GitHub**: Autorizar acceso a tu repositorio
3. **Crear Web Service**:
   - Repository: Seleccionar tu repo
   - Branch: `main` o `master`
   - Runtime: `Node`
   - Build Command: `cd todo-server && npm install`
   - Start Command: `cd todo-server && npm start`
   - Instance Type: `Free`

### Variables de entorno en Render:
- `NODE_ENV`: `production`
- `PORT`: (se configura automáticamente)

---

## 🔗 Vercel (Alternativa)

### Pasos para Vercel:
1. Instalar CLI: `npm i -g vercel`
2. Login: `vercel login`
3. Deploy: `vercel --prod`

El archivo `vercel.json` ya está configurado.

---

## 🚂 Railway (Alternativa)

### Pasos para Railway:
1. **Crear cuenta**: [railway.app](https://railway.app)
2. **Conectar repo**: GitHub integration
3. **Deploy automático**: Railway detecta Node.js automáticamente

El archivo `Procfile` ya está configurado.

---

## 🐳 Docker (Opcional)

Para deployment con Docker:

```bash
# Construir imagen
docker build -t todo-api ./todo-server

# Ejecutar contenedor
docker run -p 3000:3000 todo-api
```

O usar Docker Compose:
```bash
docker-compose up
```

---

## 📋 Checklist de Deployment

- ✅ Código commiteado en GitHub
- ✅ `package.json` configurado
- ✅ Variables de entorno definidas
- ✅ Puerto dinámico configurado (`process.env.PORT`)
- ✅ CORS configurado para producción
- ✅ Archivos de configuración creados:
  - `Procfile` (Railway/Heroku)
  - `vercel.json` (Vercel)
  - `Dockerfile` (Docker)

---

## 🔗 URLs después del deploy

Una vez deployado, tu API estará disponible en:

- **Render**: `https://tu-app-nombre.onrender.com`
- **Vercel**: `https://tu-proyecto.vercel.app`
- **Railway**: `https://tu-app.up.railway.app`

### Endpoints disponibles:
- `GET /` - Información de la API
- `GET /health` - Health check
- `GET /todos` - Listar tareas
- `POST /todos` - Crear tarea
- `PUT /todos/:id` - Actualizar tarea
- `DELETE /todos/:id` - Eliminar tarea

---

## 🛠️ Troubleshooting

### Error común: "Application failed to respond"
- Verificar que el servidor use `process.env.PORT`
- Revisar logs en la plataforma de deployment

### CORS errors:
- Verificar configuración de CORS en `server.js`
- Agregar dominios permitidos en producción

### Build failures:
- Verificar que todas las dependencias están en `package.json`
- Revisar versión de Node.js en `engines`