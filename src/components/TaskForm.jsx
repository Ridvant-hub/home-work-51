import { useState } from 'react'
import { FaPlus, FaPalette, FaTag } from 'react-icons/fa'
import { SketchPicker } from 'react-color'
import './TaskForm.css'

const TaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [color, setColor] = useState('#6366f1')
  const [showColorPicker, setShowColorPicker] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      onAdd({
        title: title.trim(),
        description: description.trim(),
        priority,
        color,
      })
      setTitle('')
      setDescription('')
      setPriority('medium')
      setColor('#6366f1')
    }
  }

  return (
    <div className="task-form-container">
      <form className="task-form" onSubmit={handleSubmit}>
        <h2 className="form-title">
          <FaPlus className="form-icon" />
          Додати нове завдання
        </h2>

        <div className="form-group">
          <label htmlFor="title">Назва завдання *</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Введіть назву завдання..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Опис</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Додайте опис завдання..."
            rows="3"
          />
        </div>

        <div className="form-group">
          <label htmlFor="priority">
            <FaTag className="label-icon" />
            Пріоритет
          </label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Низький</option>
            <option value="medium">Середній</option>
            <option value="high">Високий</option>
          </select>
        </div>

        <div className="form-group">
          <label>
            <FaPalette className="label-icon" />
            Колір завдання
          </label>
          <div className="color-picker-wrapper">
            <button
              type="button"
              className="color-picker-button"
              onClick={() => setShowColorPicker(!showColorPicker)}
              style={{ backgroundColor: color }}
            >
              {color}
            </button>
            {showColorPicker && (
              <div className="color-picker-popup">
                <div
                  className="color-picker-overlay"
                  onClick={() => setShowColorPicker(false)}
                />
                <SketchPicker
                  color={color}
                  onChangeComplete={(color) => setColor(color.hex)}
                />
              </div>
            )}
          </div>
        </div>

        <button type="submit" className="submit-button">
          <FaPlus />
          Додати завдання
        </button>
      </form>
    </div>
  )
}

export default TaskForm

