// Configuración de la API
const config = {
  // URL base de la API - cambiar según el entorno
  API_BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  
  // Configuración de timeouts
  API_TIMEOUT: 10000, // 10 segundos
  
  // Configuración de la aplicación
  APP_NAME: 'TODO App',
  APP_VERSION: '1.0.0'
}

export default config