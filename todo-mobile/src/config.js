// Configuración de la API móvil
const config = {
  // URL base de la API - cambiar según el entorno
  // Para desarrollo: usar IP local de tu computadora (no localhost)
  API_BASE_URL: 'http://192.168.1.112:3000',
  
  // Configuración de timeouts
  API_TIMEOUT: 15000, // 15 segundos (móviles pueden ser más lentos)
  
  // Configuración de la aplicación
  APP_NAME: 'TODO Mobile',
  APP_VERSION: '1.0.0'
}

export default config