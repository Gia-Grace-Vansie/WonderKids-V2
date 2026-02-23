import { useLocation, useNavigate } from 'react-router-dom';

const TITLES = {
  '/admin':          { title: 'Dashboard',  sub: 'Overview of your platform' },
  '/admin/users':    { title: 'Users',       sub: 'Manage all users & accounts' },
  '/admin/reports':  { title: 'Reports',     sub: 'Analytics & insights' },
  '/admin/settings': { title: 'Settings',    sub: 'Platform configuration' },
};

export default function AdminNavbar() {
  const { pathname } = useLocation();
  const navigate     = useNavigate();
  const { title, sub } = TITLES[pathname] ?? { title: 'Admin', sub: '' };

  return (
    <header className="admin-navbar">
      <div className="admin-navbar__left">
        <div>
          <div className="admin-navbar__title">{title}</div>
          <div className="admin-navbar__breadcrumb">Admin / {title}</div>
        </div>
      </div>

      <div className="admin-navbar__right">
        <button className="admin-nav-btn" onClick={() => navigate('/')}>
          🌐 View Site
        </button>
        <button className="admin-nav-btn admin-notif-dot">
          🔔
        </button>
        <div className="admin-avatar" title="Admin User">A</div>
      </div>
    </header>
  );
}
