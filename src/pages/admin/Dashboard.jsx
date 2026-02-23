import { Link } from 'react-router-dom';
import { ADMIN_USERS, GAMES } from '../../data/data';

const STATS = [
  { label:'Total Users',    value:'50,284', change:'+12%', up:true,  color:'#6741D9', icon:'👥' },
  { label:'Active Games',   value:'12',     change:'+2',   up:true,  color:'#0DCFCF', icon:'🎮' },
  { label:'Videos Watched', value:'284K',   change:'+18%', up:true,  color:'#37B24D', icon:'▶️' },
  { label:'Reports Filed',  value:'3',      change:'-5%',  up:false, color:'#E64980', icon:'📈' },
];

const RECENT_ACTIVITY = [
  { user:'Sophie Turner',  action:'Completed Math Galaxy Level 5', time:'2m ago',  avatar:'🧒', color:'#3B5BDB' },
  { user:'Liam Johnson',   action:'Started Science Lab Escape',    time:'8m ago',  avatar:'👦', color:'#6741D9' },
  { user:'Emma Williams',  action:'Added child account',           time:'14m ago', avatar:'👩', color:'#E64980' },
  { user:'Oliver Garcia',  action:'Reached 60 games milestone',    time:'1h ago',  avatar:'👦', color:'#0DCFCF' },
  { user:'Ava Davis',      action:'Published new course: Earth Science', time:'2h ago', avatar:'👩‍🏫', color:'#FF6B35' },
];

const SUBJECT_STATS = [
  { label:'Math',      val:78, color:'#3B5BDB' },
  { label:'Science',   val:64, color:'#0DCFCF' },
  { label:'Reading',   val:55, color:'#37B24D' },
  { label:'Art',       val:42, color:'#E64980' },
  { label:'Geography', val:38, color:'#FFD43B' },
  { label:'Music',     val:29, color:'#FF6B35' },
];

export default function Dashboard() {
  return (
    <div className="admin-page">
      {/* Header */}
      <div className="admin-page-header">
        <div>
          <h1>Good morning, Admin 👋</h1>
          <p>Here's what's happening on WonderKids World today.</p>
        </div>
        <div style={{ display:'flex', gap:10 }}>
          <Link to="/admin/reports" className="admin-btn admin-btn-ghost">📈 View Reports</Link>
          <Link to="/admin/users"   className="admin-btn admin-btn-primary">+ Add User</Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="admin-stats-grid">
        {STATS.map(({ label, value, change, up, color, icon }) => (
          <div key={label} className="admin-stat-card" style={{ '--accent':color }}>
            <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:color, borderRadius:'16px 16px 0 0' }} />
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
              <div className="admin-stat-label">{label}</div>
              <span style={{ fontSize:22 }}>{icon}</span>
            </div>
            <div className="admin-stat-value">{value}</div>
            <div className={`admin-stat-change ${up ? 'up' : 'down'}`}>
              {up ? '▲' : '▼'} {change} vs last month
            </div>
          </div>
        ))}
      </div>

      {/* Two-column row */}
      <div className="admin-card-grid">
        {/* Recent Activity */}
        <div className="admin-card">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
            <h3 style={{ fontFamily:'Nunito', fontWeight:800, fontSize:15 }}>Recent Activity</h3>
            <Link to="/admin/reports" className="admin-btn admin-btn-ghost" style={{ padding:'6px 12px', fontSize:12 }}>View All</Link>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {RECENT_ACTIVITY.map(({ user, action, time, avatar, color }) => (
              <div key={user + time} style={{ display:'flex', alignItems:'center', gap:12 }}>
                <div className="user-avatar-sm" style={{ background: `${color}30`, color, fontSize:16 }}>{avatar}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:600 }}>{user}</div>
                  <div style={{ fontSize:11.5, color:'var(--admin-muted)', marginTop:1 }}>{action}</div>
                </div>
                <div style={{ fontSize:11, color:'var(--admin-muted)', flexShrink:0 }}>{time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Subject Popularity */}
        <div className="admin-card">
          <h3 style={{ fontFamily:'Nunito', fontWeight:800, fontSize:15, marginBottom:18 }}>Subject Popularity</h3>
          <div className="admin-chart-bar-wrap">
            {SUBJECT_STATS.map(({ label, val, color }) => (
              <div key={label} className="admin-chart-row">
                <span className="admin-chart-row-label">{label}</span>
                <div className="admin-chart-bar">
                  <div className="admin-chart-fill" style={{ width:`${val}%`, background:color }} />
                </div>
                <span className="admin-chart-val">{val}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Users table */}
      <div className="admin-table-wrap">
        <div className="admin-table-header">
          <h3>Recent Users</h3>
          <Link to="/admin/users" className="admin-btn admin-btn-ghost" style={{ padding:'7px 14px', fontSize:12 }}>View All Users →</Link>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Games Played</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {ADMIN_USERS.slice(0, 5).map(({ id, name, email, role, status, joined, games, avatar, color }) => (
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
                <td><span className="admin-badge blue">{role}</span></td>
                <td>
                  <span className={`admin-badge ${status === 'active' ? 'green' : status === 'pending' ? 'yellow' : 'gray'}`}>
                    {status === 'active' ? '● ' : '○ '}{status}
                  </span>
                </td>
                <td style={{ fontFamily:'DM Mono', fontSize:13 }}>{games}</td>
                <td style={{ color:'var(--admin-muted)', fontSize:13 }}>{joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
