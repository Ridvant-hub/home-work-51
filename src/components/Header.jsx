import { FaTasks, FaClock } from 'react-icons/fa'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-title">
          <FaTasks className="header-icon" />
          <h1>Менеджер Завдань</h1>
        </div>
        <div className="header-subtitle">
          <FaClock className="subtitle-icon" />
          <span>Організуйте своє життя</span>
        </div>
      </div>
    </header>
  )
}

export default Header

