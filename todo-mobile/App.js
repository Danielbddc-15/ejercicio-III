import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { Ionicons } from '@expo/vector-icons'

// Importar componentes y servicios
import TodoItem from './src/components/TodoItem'
import TodoForm from './src/components/TodoForm'
import StatsCard from './src/components/StatsCard'
import { todoService } from './src/services/api'

export default function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')
  const [editingTodo, setEditingTodo] = useState(null)

  // Cargar tareas al iniciar la aplicación
  useEffect(() => {
    fetchTodos()
  }, [])

  // Función para obtener todas las tareas
  const fetchTodos = async () => {
    try {
      setError('')
      const response = await todoService.getAll()
      if (response.success) {
        setTodos(response.data)
      }
    } catch (err) {
      setError(err.message || 'Error al cargar las tareas')
      console.error('Error fetching todos:', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  // Función para refrescar (pull to refresh)
  const onRefresh = () => {
    setRefreshing(true)
    fetchTodos()
  }

  // Función para crear una nueva tarea
  const createTodo = async (todoData) => {
    try {
      const response = await todoService.create(todoData)
      if (response.success) {
        setTodos([response.data, ...todos])
        setError('')
        Alert.alert('Éxito', 'Tarea creada correctamente')
      }
    } catch (err) {
      setError(err.message || 'Error al crear la tarea')
      Alert.alert('Error', err.message || 'Error al crear la tarea')
      console.error('Error creating todo:', err)
    }
  }

  // Función para actualizar una tarea
  const updateTodo = async (id, updates) => {
    try {
      const response = await todoService.update(id, updates)
      if (response.success) {
        setTodos(todos.map(todo => 
          todo.id === id ? response.data : todo
        ))
        setEditingTodo(null)
        setError('')
        Alert.alert('Éxito', 'Tarea actualizada correctamente')
      }
    } catch (err) {
      setError(err.message || 'Error al actualizar la tarea')
      Alert.alert('Error', err.message || 'Error al actualizar la tarea')
      console.error('Error updating todo:', err)
    }
  }

  // Función para eliminar una tarea
  const deleteTodo = async (id) => {
    console.log('Intentando eliminar tarea:', id)
    try {
      const response = await todoService.delete(id)
      console.log('Respuesta del servidor:', response)
      if (response.success) {
        setTodos(todos.filter(todo => todo.id !== id))
        setError('')
        Alert.alert('Éxito', 'Tarea eliminada correctamente')
      } else {
        Alert.alert('Error', 'No se pudo eliminar la tarea')
      }
    } catch (err) {
      console.error('Error completo al eliminar:', err)
      setError(err.message || 'Error al eliminar la tarea')
      Alert.alert('Error', err.message || 'Error al eliminar la tarea')
    }
  }

  // Función para alternar el estado completado
  const toggleComplete = (id, completed) => {
    updateTodo(id, { completed: !completed })
  }

  // Función para iniciar la edición
  const startEditing = (todo) => {
    setEditingTodo(todo)
  }

  // Función para cancelar la edición
  const cancelEditing = () => {
    setEditingTodo(null)
  }

  // Función para guardar la edición
  const saveEditing = (updatedData) => {
    updateTodo(editingTodo.id, updatedData)
  }

  // Renderizar item de la lista
  const renderTodoItem = ({ item }) => (
    <TodoItem
      todo={item}
      onToggleComplete={toggleComplete}
      onEdit={startEditing}
      onDelete={deleteTodo}
    />
  )

  // Renderizar estado vacío
  const renderEmptyComponent = () => (
    <View style={styles.emptyState}>
      <Ionicons name="list" size={64} color="#9ca3af" />
      <Text style={styles.emptyTitle}>No hay tareas</Text>
      <Text style={styles.emptyText}>¡Agrega tu primera tarea arriba!</Text>
    </View>
  )

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#3b82f6" />
          <Text style={styles.loadingText}>Cargando tareas...</Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Ionicons name="checkmark-circle" size={32} color="#3b82f6" />
          <Text style={styles.headerTitle}>TODO Mobile</Text>
        </View>
      </View>

      <KeyboardAvoidingView 
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
        <TodoForm
          onSubmit={editingTodo ? saveEditing : createTodo}
          initialData={editingTodo}
          onCancel={editingTodo ? cancelEditing : undefined}
        />
        {todos.length > 0 && <StatsCard todos={todos} />}
        <FlatList
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={renderEmptyComponent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#3b82f6']}
              tintColor="#3b82f6"
            />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={todos.length === 0 ? styles.emptyList : undefined}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    elevation: 1,
    // Para React Native Web, usar boxShadow
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
    marginLeft: 12,
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6b7280',
  },
  errorContainer: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
    borderWidth: 1,
    margin: 16,
    padding: 12,
    borderRadius: 8,
  },
  errorText: {
    color: '#dc2626',
    textAlign: 'center',
    fontSize: 14,
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1f2937',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
  },
})
