import { useState } from 'react'
import TaskItem from './TaskItem'
import { FaListUl, FaFilter } from 'react-icons/fa'
import './TaskList.css'

const TaskList = ({ tasks, onDelete, onToggleComplete, onUpdate }) => {
  const [filter, setFilter] = useState('all') // all, active, completed

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1
    }
    const priorityOrder = { high: 3, medium: 2, low: 1 }
    return priorityOrder[b.priority] - priorityOrder[a.priority]
  })

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <h2 className="list-title">
          <FaListUl className="list-icon" />
          Список завдань ({filteredTasks.length})
        </h2>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            <FaFilter />
            Всі
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Активні
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Виконані
          </button>
        </div>
      </div>

      <div className="task-list">
        {sortedTasks.length === 0 ? (
          <div className="empty-state">
            <p>Немає завдань для відображення</p>
          </div>
        ) : (
          sortedTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onDelete={onDelete}
              onToggleComplete={onToggleComplete}
              onUpdate={onUpdate}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default TaskList

