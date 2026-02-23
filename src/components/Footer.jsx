import { NavLink } from 'react-router-dom';

const LINKS = {
  Platform: [
    { label: 'Games',    to: '/games' },
    { label: 'Videos',   to: '/videos' },
    { label: 'Learning', to: '/learning' },
    { label: 'For Teachers', to: '/about' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Contact',  to: '/contact' },
    { label: 'Careers',  to: '/about' },
    { label: 'Admin',    to: '/admin' },
  ],
  Support: [
    { label: 'Help Center', to: '/contact' },
    { label: 'Privacy',     to: '/contact' },
    { label: 'Terms',       to: '/contact' },
    { label: 'Safety',      to: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="navbar__logo-icon">WK</div>
            <div className="navbar__logo-text">
              <strong style={{ color: '#fff' }}>WonderKids</strong>
              <span style={{ color: 'rgba(255,255,255,0.5)' }}>World</span>
            </div>
          </NavLink>
          <p>
            Transforming education into an adventure for 50,000+ kids worldwide.
            Interactive lessons, games, and personalized learning paths.
          </p>
        </div>

        {Object.entries(LINKS).map(([section, items]) => (
          <div key={section} className="footer__col">
            <h4>{section}</h4>
            <ul>
              {items.map(({ label, to }) => (
                <li key={label}>
                  <NavLink to={to}>{label}</NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer__bottom">
        <span>© 2025 WonderKids World. All rights reserved.</span>
        <div className="footer__socials">
          {['🐦', '📘', '📸', '▶️'].map((icon, i) => (
            <button key={i} className="footer__social-btn" title={['Twitter', 'Facebook', 'Instagram', 'YouTube'][i]}>
              {icon}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
