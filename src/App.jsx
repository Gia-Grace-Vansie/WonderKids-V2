import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Layouts
import PublicLayout from './components/PublicLayout';
import AdminLayout  from './components/AdminLayout';

// Public pages
import Home     from './pages/Home';
import Games    from './pages/Games';
import Videos   from './pages/Videos';
import Learning from './pages/Learning';
import About    from './pages/About';
import Contact  from './pages/Contact';

// Admin pages
import Dashboard from './pages/admin/Dashboard';
import Users     from './pages/admin/Users';
import Reports   from './pages/admin/Reports';
import Settings  from './pages/admin/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Public routes ── */}
        <Route element={<PublicLayout />}>
          <Route path="/"         element={<Home />} />
          <Route path="/games"    element={<Games />} />
          <Route path="/videos"   element={<Videos />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/about"    element={<About />} />
          <Route path="/contact"  element={<Contact />} />
        </Route>

        {/* ── Admin routes ── */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index              element={<Dashboard />} />
          <Route path="users"       element={<Users />} />
          <Route path="reports"     element={<Reports />} />
          <Route path="settings"    element={<Settings />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}
