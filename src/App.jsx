import { useState, useEffect } from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useIdleTimer } from 'react-idle-timer'
import { toast } from 'react-toastify'
import Header from './components/Header'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import TaskStats from './components/TaskStats'
import IdleWarning from './components/IdleWarning'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks')
    return savedTasks ? JSON.parse(savedTasks) : []
  })
  const [isIdle, setIsIdle] = useState(false)

  // Збереження завдань у localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Налаштування Idle Timer
  const handleOnIdle = () => {
    setIsIdle(true)
    toast.warning('Ви неактивні вже 30 секунд!', {
      position: 'top-center',
      autoClose: 3000,
    })
  }

  const handleOnActive = () => {
    setIsIdle(false)
  }

  const { getRemainingTime, getLastActiveTime, activate } = useIdleTimer({
    timeout: 30000, // 30 секунд
    onIdle: handleOnIdle,
    onActive: handleOnActive,
    throttle: 1000,
  })

  // Додавання нового завдання
  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      ...task,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks([...tasks, newTask])
    toast.success('Завдання успішно додано!', {
      position: 'top-right',
      autoClose: 2000,
    })
  }

  // Видалення завдання
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
    toast.error('Завдання видалено', {
      position: 'top-right',
      autoClose: 2000,
    })
  }

  // Перемикання статусу виконання
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
    const task = tasks.find((t) => t.id === id)
    if (task && !task.completed) {
      toast.success('Завдання виконано! 🎉', {
        position: 'top-right',
        autoClose: 2000,
      })
    }
  }

  // Редагування завдання
  const updateTask = (id, updatedTask) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, ...updatedTask } : task))
    )
    toast.info('Завдання оновлено', {
      position: 'top-right',
      autoClose: 2000,
    })
  }

  return (
    <div className="app">
      <Header />
      <div className="container">
        <TaskStats tasks={tasks} />
        <TaskForm onAdd={addTask} />
        <TaskList
          tasks={tasks}
          onDelete={deleteTask}
          onToggleComplete={toggleComplete}
          onUpdate={updateTask}
        />
      </div>
      <IdleWarning
        isIdle={isIdle}
        remainingTime={getRemainingTime()}
        lastActiveTime={getLastActiveTime()}
        onActivate={activate}
      />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  )
}

export default App

