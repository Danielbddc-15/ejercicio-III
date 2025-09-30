FROM node:18-alpine

WORKDIR /app

# Copiar package.json del servidor
COPY todo-server/package*.json ./

# Instalar dependencias
RUN npm install --only=production

# Copiar el código del servidor
COPY todo-server/ ./

# Exponer puerto
EXPOSE 3000

# Variables de entorno
ENV NODE_ENV=production
ENV PORT=3000

# Comando para iniciar
CMD ["npm", "start"]