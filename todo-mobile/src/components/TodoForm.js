import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'

const TodoForm = ({ onSubmit, initialData = null, onCancel }) => {
  const { t } = useTranslation()
  const [title, setTitle] = useState(initialData?.title || '')
  const [description, setDescription] = useState(initialData?.description || '')

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert(t('messagesError'), t('messagesTitleRequired'))
      return
    }

    onSubmit({
      title: title.trim(),
      description: description.trim()
    })

    // Limpiar formulario si es nuevo (no edición)
    if (!initialData) {
      setTitle('')
      setDescription('')
    }
  }

  const isEditing = !!initialData

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {isEditing ? t('formEditTask') : t('formNewTask')}
      </Text>
      
      <TextInput
        style={styles.input}
        placeholder={t('formTitlePlaceholder')}
        value={title}
        onChangeText={setTitle}
        autoCapitalize="sentences"
        returnKeyType="next"
      />
      
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder={t('formDescriptionPlaceholder')}
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={3}
        autoCapitalize="sentences"
        returnKeyType="done"
      />
      
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={handleSubmit}
        >
          <Ionicons 
            name={isEditing ? "checkmark" : "add"} 
            size={20} 
            color="#ffffff" 
            style={styles.buttonIcon}
          />
          <Text style={styles.primaryButtonText}>
            {isEditing ? t('buttonsUpdate') : t('buttonsAdd')}
          </Text>
        </TouchableOpacity>
        
        {isEditing && (
          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={onCancel}
          >
            <Ionicons 
              name="close" 
              size={20} 
              color="#6b7280" 
              style={styles.buttonIcon}
            />
            <Text style={styles.secondaryButtonText}>
              {t('buttonsCancel')}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    margin: 16,
    elevation: 3,
    // Para React Native Web, usar boxShadow
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: '#f9fafb',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 8,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    elevation: 1,
    marginHorizontal: 6,
  },
  primaryButton: {
    backgroundColor: '#3b82f6',
  },
  secondaryButton: {
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  buttonIcon: {
    marginRight: 8,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '500',
  },
})

export default TodoForm