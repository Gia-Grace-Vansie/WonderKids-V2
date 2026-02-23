import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar__logo">
        <div className="navbar__logo-icon">WK</div>
        <div className="navbar__logo-text">
          <strong>WonderKids</strong>
          <span>World</span>
        </div>
      </NavLink>

      <ul className="navbar__links">
        {[
          { to: '/',         label: 'Home' },
          { to: '/games',    label: 'Games' },
          { to: '/learning', label: 'Learning' },
          { to: '/videos',   label: 'Videos' },
          { to: '/about',    label: 'About' },
          { to: '/contact',  label: 'Contact' },
        ].map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              {label}
            </NavLink>
          </li>
        ))}
        <li>
          <NavLink to="/games" className="navbar__cta">
            Start Learning
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
