import React from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

const TodoItem = ({ todo, onToggleComplete, onEdit, onDelete }) => {
  const { t } = useTranslation()
  
  const handleDelete = () => {
    Alert.alert(
      t('buttonsDelete'),
      `${t('todoConfirmDelete')} "${todo.title}"?`,
      [
        {
          text: t('buttonsCancel'),
          style: 'cancel'
        },
        {
          text: t('todoConfirmDeleteButton'),
          style: 'destructive',
          onPress: () => {
            console.log('Eliminando tarea con ID:', todo.id)
            onDelete(todo.id)
          }
        }
      ]
    )
  }

  return (
    <View style={[styles.container, todo.completed && styles.completedContainer]}>
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => onToggleComplete(todo.id, todo.completed)}
      >
        <Ionicons
          name={todo.completed ? 'checkbox' : 'checkbox-outline'}
          size={24}
          color={todo.completed ? '#10b981' : '#6b7280'}
        />
      </TouchableOpacity>
      
      <View style={styles.content}>
        <Text style={[styles.title, todo.completed && styles.completedText]}>
          {todo.title}
        </Text>
        {todo.description && (
          <Text style={[styles.description, todo.completed && styles.completedText]}>
            {todo.description}
          </Text>
        )}
        <Text style={styles.date}>
          {t('todoCreated')}: {new Date(todo.createdAt).toLocaleDateString()}
        </Text>
      </View>
      
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => onEdit(todo)}
        >
          <Ionicons name="pencil" size={20} color="#3b82f6" />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={handleDelete}
        >
          <Ionicons name="trash" size={20} color="#ef4444" />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    elevation: 2,
    // Para React Native Web, usar boxShadow
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
  },
  completedContainer: {
    opacity: 0.7,
  },
  checkbox: {
    marginRight: 12,
    marginTop: 2,
  },
  content: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
    lineHeight: 20,
  },
  date: {
    fontSize: 12,
    color: '#9ca3af',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
    marginLeft: 4,
  },
  deleteButton: {
    // Estilo específico para el botón de eliminar si es necesario
  },
})

export default TodoItem