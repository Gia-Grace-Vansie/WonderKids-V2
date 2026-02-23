import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminNavbar  from './AdminNavbar';
import AdminFooter  from './AdminFooter';

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AdminNavbar />
        <main className="admin-content" style={{ flex: 1 }}>
          <Outlet />
        </main>
        <AdminFooter />
      </div>
    </div>
  );
}
