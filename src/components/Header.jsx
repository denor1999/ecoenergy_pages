import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Главная' },
  { to: '/about', label: 'О нас' },
  { to: '/services', label: 'Услуги' },
  { to: '/cases', label: 'Кейсы' },
  { to: '/technology', label: 'Технологии' },
  { to: '/contacts', label: 'Контакты' },
]

export default function Header() {
  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo-block" aria-label="ЭкоМысли — на главную">
          <img
            src="/images/logo.png"
            alt="ЭкоМысли"
            className="logo-icon"
            width="40"
            height="40"
            decoding="async"
          />
          <span className="logo-text">
            Эко<em>Мысли</em>
          </span>
        </Link>

        <nav className="main-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
