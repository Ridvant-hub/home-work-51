import { FaChartBar, FaCheckCircle, FaClock, FaExclamationCircle } from 'react-icons/fa'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import './TaskStats.css'

const TaskStats = ({ tasks }) => {
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((t) => t.completed).length
  const activeTasks = totalTasks - completedTasks
  const highPriorityTasks = tasks.filter((t) => t.priority === 'high' && !t.completed).length

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const chartData = [
    { name: 'Виконані', value: completedTasks, color: '#10b981' },
    { name: 'Активні', value: activeTasks, color: '#6366f1' },
  ]

  const priorityData = [
    { name: 'Високий', value: tasks.filter((t) => t.priority === 'high').length, color: '#ef4444' },
    { name: 'Середній', value: tasks.filter((t) => t.priority === 'medium').length, color: '#f59e0b' },
    { name: 'Низький', value: tasks.filter((t) => t.priority === 'low').length, color: '#10b981' },
  ]

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <div className="stat-card">
      <div className="stat-icon" style={{ backgroundColor: `${color}20`, color }}>
        <Icon />
      </div>
      <div className="stat-content">
        <h3 className="stat-value">{value}</h3>
        <p className="stat-title">{title}</p>
      </div>
    </div>
  )

  return (
    <div className="task-stats-container">
      <h2 className="stats-title">
        <FaChartBar className="stats-title-icon" />
        Статистика
      </h2>

      <div className="stats-grid">
        <StatCard
          icon={FaCheckCircle}
          title="Всього завдань"
          value={totalTasks}
          color="#6366f1"
        />
        <StatCard
          icon={FaClock}
          title="Активні"
          value={activeTasks}
          color="#f59e0b"
        />
        <StatCard
          icon={FaCheckCircle}
          title="Виконані"
          value={completedTasks}
          color="#10b981"
        />
        <StatCard
          icon={FaExclamationCircle}
          title="Високий пріоритет"
          value={highPriorityTasks}
          color="#ef4444"
        />
      </div>

      <div className="completion-rate">
        <div className="rate-header">
          <span>Прогрес виконання</span>
          <span className="rate-percentage">{completionRate}%</span>
        </div>
        <div className="rate-bar">
          <div
            className="rate-fill"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      {totalTasks > 0 && (
        <div className="charts-container">
          <div className="chart-wrapper">
            <h3 className="chart-title">Статус завдань</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-wrapper">
            <h3 className="chart-title">Пріоритети</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => value > 0 ? `${name}: ${value}` : ''}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}

export default TaskStats

