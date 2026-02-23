import { NavLink, useNavigate } from 'react-router-dom';

const NAV = [
  {
    section: 'Overview',
    items: [
      { to: '/admin',           icon: '📊', label: 'Dashboard', end: true },
    ],
  },
  {
    section: 'Manage',
    items: [
      { to: '/admin/users',     icon: '👥', label: 'Users',    badge: '8' },
      { to: '/admin/reports',   icon: '📈', label: 'Reports' },
    ],
  },
  {
    section: 'System',
    items: [
      { to: '/admin/settings',  icon: '⚙️', label: 'Settings' },
    ],
  },
];

export default function AdminSidebar() {
  const navigate = useNavigate();

  return (
    <aside className="admin-sidebar">
      {/* Logo */}
      <div className="admin-sidebar__logo">
        <div className="admin-sidebar__logo-icon">WK</div>
        <div className="admin-sidebar__logo-text">
          <strong>WonderKids</strong>
          <span>Admin Portal</span>
        </div>
      </div>

      {/* Nav sections */}
      {NAV.map(({ section, items }) => (
        <div key={section} className="admin-sidebar__section">
          <div className="admin-sidebar__section-label">{section}</div>
          <nav className="admin-sidebar__nav">
            {items.map(({ to, icon, label, badge, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `admin-sidebar__link${isActive ? ' active' : ''}`
                }
              >
                <span className="admin-sidebar__link-icon">{icon}</span>
                {label}
                {badge && <span className="admin-sidebar__badge">{badge}</span>}
              </NavLink>
            ))}
          </nav>
        </div>
      ))}

      {/* Footer / user info */}
      <div className="admin-sidebar__footer">
        <div
          className="admin-sidebar__user"
          onClick={() => navigate('/')}
          title="Back to site"
        >
          <div className="admin-sidebar__user-avatar">A</div>
          <div>
            <div className="admin-sidebar__user-name">Admin User</div>
            <div className="admin-sidebar__user-role">← Back to site</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
