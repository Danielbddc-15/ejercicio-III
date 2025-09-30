import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2, Edit2, Check, X, ListTodo } from 'lucide-react'
import { todoService } from './services/api.js'
import LanguageSelector from './components/LanguageSelector.jsx'
import './App.css'

function App() {
  const { t } = useTranslation()
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState({ title: '', description: '' })
  const [editingTodo, setEditingTodo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Obtener todas las tareas al cargar la aplicación
  useEffect(() => {
    fetchTodos()
  }, [])

  // Función para obtener todas las tareas
  const fetchTodos = async () => {
    try {
      setLoading(true)
      const response = await todoService.getAll()
      if (response.success) {
        setTodos(response.data)
      }
    } catch (err) {
      setError(err.message || t('messages.errorLoading'))
      console.error('Error fetching todos:', err)
    } finally {
      setLoading(false)
    }
  }

  // Función para crear una nueva tarea
  const createTodo = async (e) => {
    e.preventDefault()
    if (!newTodo.title.trim()) return

    try {
      const response = await todoService.create(newTodo)
      if (response.success) {
        setTodos([...todos, response.data])
        setNewTodo({ title: '', description: '' })
        setError('')
      }
    } catch (err) {
      setError(err.message || t('messages.errorCreating'))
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
      }
    } catch (err) {
      setError(err.message || t('messages.errorUpdating'))
      console.error('Error updating todo:', err)
    }
  }

  // Función para eliminar una tarea
  const deleteTodo = async (id) => {
    try {
      const response = await todoService.delete(id)
      if (response.success) {
        setTodos(todos.filter(todo => todo.id !== id))
        setError('')
      }
    } catch (err) {
      setError(err.message || t('messages.errorDeleting'))
      console.error('Error deleting todo:', err)
    }
  }

  // Función para alternar el estado completado
  const toggleComplete = (id, completed) => {
    updateTodo(id, { completed: !completed })
  }

  // Función para iniciar la edición
  const startEditing = (todo) => {
    setEditingTodo({ ...todo })
  }

  // Función para cancelar la edición
  const cancelEditing = () => {
    setEditingTodo(null)
  }

  // Función para guardar la edición
  const saveEditing = () => {
    if (editingTodo.title.trim()) {
      updateTodo(editingTodo.id, {
        title: editingTodo.title,
        description: editingTodo.description
      })
    }
  }

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <ListTodo size={48} />
          <p>{t('app.loading')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <ListTodo size={32} />
          <h1>{t('app.title')}</h1>
        </div>
      </header>

      <main className="main">
        <LanguageSelector />
        
        {error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        {/* Formulario para nueva tarea */}
        <form onSubmit={createTodo} className="todo-form">
          <div className="form-group">
            <input
              type="text"
              placeholder={t('todo.titlePlaceholder')}
              value={newTodo.title}
              onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <textarea
              placeholder={t('todo.descriptionPlaceholder')}
              value={newTodo.description}
              onChange={(e) => setNewTodo({ ...newTodo, description: e.target.value })}
              className="form-textarea"
              rows="2"
            />
          </div>
          <button type="submit" className="btn btn-primary">
            <Plus size={20} />
            {t('todo.addTask')}
          </button>
        </form>

        {/* Lista de tareas */}
        <div className="todos-container">
          {todos.length === 0 ? (
            <div className="empty-state">
              <ListTodo size={64} />
              <h3>{t('todo.noTasks')}</h3>
              <p>{t('todo.firstTaskMessage')}</p>
            </div>
          ) : (
            <div className="todos-list">
              {todos.map((todo) => (
                <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                  {editingTodo && editingTodo.id === todo.id ? (
                    // Modo edición
                    <div className="todo-edit">
                      <input
                        type="text"
                        value={editingTodo.title}
                        onChange={(e) => setEditingTodo({ ...editingTodo, title: e.target.value })}
                        className="edit-input"
                      />
                      <textarea
                        value={editingTodo.description}
                        onChange={(e) => setEditingTodo({ ...editingTodo, description: e.target.value })}
                        className="edit-textarea"
                        rows="2"
                      />
                      <div className="edit-actions">
                        <button onClick={saveEditing} className="btn btn-success">
                          <Check size={16} />
                        </button>
                        <button onClick={cancelEditing} className="btn btn-secondary">
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    // Modo vista
                    <div className="todo-content">
                      <div className="todo-check">
                        <input
                          type="checkbox"
                          checked={todo.completed}
                          onChange={() => toggleComplete(todo.id, todo.completed)}
                          className="checkbox"
                        />
                      </div>
                      <div className="todo-text">
                        <h3 className="todo-title">{todo.title}</h3>
                        {todo.description && (
                          <p className="todo-description">{todo.description}</p>
                        )}
                        <div className="todo-meta">
                          <span>{t('todo.created')}: {new Date(todo.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="todo-actions">
                        <button
                          onClick={() => startEditing(todo)}
                          className="btn btn-icon"
                          title={t('todo.edit')}
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => deleteTodo(todo.id)}
                          className="btn btn-icon btn-danger"
                          title={t('todo.delete')}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Estadísticas */}
        {todos.length > 0 && (
          <div className="stats">
            <div className="stats-item">
              <span className="stats-number">{todos.length}</span>
              <span className="stats-label">{t('stats.total')}</span>
            </div>
            <div className="stats-item">
              <span className="stats-number">{todos.filter(t => !t.completed).length}</span>
              <span className="stats-label">{t('stats.pending')}</span>
            </div>
            <div className="stats-item">
              <span className="stats-number">{todos.filter(t => t.completed).length}</span>
              <span className="stats-label">{t('stats.completed')}</span>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>{t('footer.text')}</p>
      </footer>
    </div>
  )
}

export default App
