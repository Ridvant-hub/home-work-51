import { useState } from 'react'
import { FaTrash, FaEdit, FaCheck, FaTimes, FaExclamationTriangle } from 'react-icons/fa'
import './TaskItem.css'

const TaskItem = ({ task, onDelete, onToggleComplete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description || '')

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(task.title)
    setEditDescription(task.description || '')
    setIsEditing(false)
  }

  const getPriorityIcon = () => {
    if (task.priority === 'high') {
      return <FaExclamationTriangle className="priority-icon high" />
    }
    return null
  }

  const getPriorityLabel = () => {
    const labels = {
      low: 'Низький',
      medium: 'Середній',
      high: 'Високий',
    }
    return labels[task.priority] || 'Середній'
  }

  return (
    <div
      className={`task-item ${task.completed ? 'completed' : ''}`}
      style={{ borderLeftColor: task.color || '#6366f1' }}
    >
      {isEditing ? (
        <div className="task-edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input"
            placeholder="Назва завдання"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="edit-textarea"
            placeholder="Опис завдання"
            rows="2"
          />
          <div className="edit-actions">
            <button onClick={handleSave} className="save-btn">
              <FaCheck /> Зберегти
            </button>
            <button onClick={handleCancel} className="cancel-btn">
              <FaTimes /> Скасувати
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="task-content">
            <div className="task-header">
              <h3 className="task-title">{task.title}</h3>
              <div className="task-priority">
                {getPriorityIcon()}
                <span className="priority-badge">{getPriorityLabel()}</span>
              </div>
            </div>
            {task.description && (
              <p className="task-description">{task.description}</p>
            )}
            <div className="task-meta">
              <span className="task-date">
                {new Date(task.createdAt).toLocaleDateString('uk-UA', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </div>
          <div className="task-actions">
            <button
              onClick={() => onToggleComplete(task.id)}
              className={`action-btn complete-btn ${task.completed ? 'completed' : ''}`}
              title={task.completed ? 'Позначити як невиконане' : 'Позначити як виконане'}
            >
              <FaCheck />
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="action-btn edit-btn"
              title="Редагувати"
            >
              <FaEdit />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="action-btn delete-btn"
              title="Видалити"
            >
              <FaTrash />
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default TaskItem

