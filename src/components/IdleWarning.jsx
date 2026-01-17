import { FaExclamationTriangle, FaMousePointer } from 'react-icons/fa'
import './IdleWarning.css'

const IdleWarning = ({ isIdle, remainingTime, lastActiveTime, onActivate }) => {
  if (!isIdle) return null

  const formatTime = (ms) => {
    const seconds = Math.floor(ms / 1000)
    return `${seconds}с`
  }

  return (
    <div className="idle-warning-overlay">
      <div className="idle-warning-modal">
        <div className="idle-warning-icon">
          <FaExclamationTriangle />
        </div>
        <h2 className="idle-warning-title">Ви неактивні!</h2>
        <p className="idle-warning-message">
          Ви не виконували жодних дій протягом 30 секунд.
        </p>
        <div className="idle-warning-info">
          <p>Остання активність: {new Date(lastActiveTime).toLocaleTimeString('uk-UA')}</p>
        </div>
        <button onClick={onActivate} className="idle-warning-button">
          <FaMousePointer />
          Продовжити роботу
        </button>
      </div>
    </div>
  )
}

export default IdleWarning

