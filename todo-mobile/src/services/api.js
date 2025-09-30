import axios from 'axios'
import config from '../config.js'

// Configurar instancia de axios
const api = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: config.API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error)
    
    if (error.code === 'ECONNREFUSED' || error.code === 'NETWORK_ERROR') {
      throw new Error('No se puede conectar al servidor. Verifica tu conexión y que el servidor esté ejecutándose.')
    }
    
    if (error.response?.status === 404) {
      throw new Error('Recurso no encontrado.')
    }
    
    if (error.response?.status >= 500) {
      throw new Error('Error del servidor. Intenta de nuevo más tarde.')
    }
    
    if (error.code === 'ECONNABORTED') {
      throw new Error('La conexión tardó demasiado. Intenta de nuevo.')
    }
    
    throw error
  }
)

// Servicios para TODOs
export const todoService = {
  // Obtener todas las tareas
  getAll: async () => {
    const response = await api.get('/todos')
    return response.data
  },

  // Obtener una tarea por ID
  getById: async (id) => {
    const response = await api.get(`/todos/${id}`)
    return response.data
  },

  // Crear nueva tarea
  create: async (todoData) => {
    const response = await api.post('/todos', todoData)
    return response.data
  },

  // Actualizar tarea
  update: async (id, todoData) => {
    const response = await api.put(`/todos/${id}`, todoData)
    return response.data
  },

  // Eliminar tarea
  delete: async (id) => {
    const response = await api.delete(`/todos/${id}`)
    return response.data
  }
}

// Servicio para health check
export const healthService = {
  check: async () => {
    const response = await api.get('/health')
    return response.data
  }
}

export default api