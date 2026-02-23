import { useState, useMemo } from 'react';
import { ADMIN_USERS } from '../../data/data';

const ROLES    = ['All', 'Student', 'Parent', 'Teacher', 'Admin'];
const STATUSES = ['All', 'active', 'inactive', 'pending'];

export default function Users() {
  const [query,  setQuery]  = useState('');
  const [role,   setRole]   = useState('All');
  const [status, setStatus] = useState('All');

  const filtered = useMemo(() =>
    ADMIN_USERS.filter(u =>
      (role   === 'All' || u.role   === role) &&
      (status === 'All' || u.status === status) &&
      (u.name.toLowerCase().includes(query.toLowerCase()) ||
       u.email.toLowerCase().includes(query.toLowerCase()))
    ), [query, role, status]
  );

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Users</h1>
          <p>Manage all {ADMIN_USERS.length} registered users on the platform.</p>
        </div>
        <button className="admin-btn admin-btn-primary" onClick={() => alert('Add User form would open here.')}>
          + Add User
        </button>
      </div>

      {/* Stat summary */}
      <div className="admin-stats-grid" style={{ gridTemplateColumns:'repeat(4,1fr)', marginBottom:24 }}>
        {[
          { label:'Total Users', val: ADMIN_USERS.length, color:'#6741D9' },
          { label:'Students',    val: ADMIN_USERS.filter(u => u.role==='Student').length, color:'#3B5BDB' },
          { label:'Active',      val: ADMIN_USERS.filter(u => u.status==='active').length, color:'#37B24D' },
          { label:'Pending',     val: ADMIN_USERS.filter(u => u.status==='pending').length, color:'#FFD43B' },
        ].map(({ label, val, color }) => (
          <div key={label} className="admin-stat-card">
            <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:color, borderRadius:'16px 16px 0 0' }} />
            <div className="admin-stat-label">{label}</div>
            <div className="admin-stat-value" style={{ fontSize:'1.8rem' }}>{val}</div>
          </div>
        ))}
      </div>

      {/* Filters row */}
      <div style={{ display:'flex', gap:12, marginBottom:20, flexWrap:'wrap', alignItems:'center' }}>
        <div className="admin-search">
          <span>🔍</span>
          <input placeholder="Search users…" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <select className="admin-select" value={role} onChange={e => setRole(e.target.value)}>
          {ROLES.map(r => <option key={r}>{r}</option>)}
        </select>
        <select className="admin-select" value={status} onChange={e => setStatus(e.target.value)}>
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        <span style={{ marginLeft:'auto', fontSize:13, color:'var(--admin-muted)' }}>
          {filtered.length} result{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Games Played</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign:'center', padding:40, color:'var(--admin-muted)' }}>
                  😢 No users match your filter.
                </td>
              </tr>
            ) : (
              filtered.map(({ id, name, email, role, status, joined, games, avatar, color }) => (
                <tr key={id}>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div className="user-avatar-sm" style={{ background:`${color}25`, color }}>{avatar}</div>
                      <div>
                        <div style={{ fontSize:13, fontWeight:600 }}>{name}</div>
                        <div style={{ fontSize:11, color:'var(--admin-muted)' }}>{email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`admin-badge ${
                      role==='Admin' ? 'red' : role==='Teacher' ? 'yellow' : role==='Parent' ? 'blue' : 'gray'
                    }`}>{role}</span>
                  </td>
                  <td>
                    <span className={`admin-badge ${
                      status==='active' ? 'green' : status==='pending' ? 'yellow' : 'gray'
                    }`}>
                      {status === 'active' ? '● ' : '○ '}{status}
                    </span>
                  </td>
                  <td style={{ fontFamily:'DM Mono', fontSize:13 }}>{games}</td>
                  <td style={{ color:'var(--admin-muted)', fontSize:13 }}>{joined}</td>
                  <td>
                    <div style={{ display:'flex', gap:6 }}>
                      <button className="admin-btn admin-btn-ghost" style={{ padding:'5px 10px', fontSize:12 }}
                        onClick={() => alert(`Edit user: ${name}`)}>✏️ Edit</button>
                      <button className="admin-btn admin-btn-danger" style={{ padding:'5px 10px', fontSize:12 }}
                        onClick={() => alert(`Remove user: ${name}`)}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
