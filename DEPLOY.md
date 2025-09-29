# Deploy Configuration

Este proyecto está configurado para deployarse en múltiples plataformas:

## Render (Recomendado)

1. Crear cuenta en [Render](https://render.com)
2. Conectar repositorio de GitHub
3. Crear nuevo Web Service
4. Configuración:
   - **Build Command**: `cd todo-server && npm install`
   - **Start Command**: `cd todo-server && npm start`
   - **Environment**: Node
   - **Region**: Oregon (US West)

## Vercel

1. Instalar Vercel CLI: `npm i -g vercel`
2. Ejecutar: `vercel` desde la raíz del proyecto
3. Seguir las instrucciones

## Railway

1. Crear cuenta en [Railway](https://railway.app)
2. Conectar repositorio
3. Railway detectará automáticamente Node.js
4. El `Procfile` se encargará de la configuración

## Variables de entorno

Para producción, configurar:
- `PORT`: Puerto del servidor (automático en la mayoría de plataformas)
- `NODE_ENV`: `production`

## Estructura para deploy

```
todo-server/
├── server.js          # Servidor principal
├── package.json       # Dependencias y scripts
├── Procfile          # Configuración para Railway/Heroku
└── README.md         # Documentación
```

## URLs después del deploy

- **API Base**: `https://tu-app.render.com` (o el dominio asignado)
- **Health Check**: `https://tu-app.render.com/health`
- **Todos API**: `https://tu-app.render.com/todos`