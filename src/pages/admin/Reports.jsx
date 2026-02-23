const MONTHLY = [
  { month:'Oct', users:3200, sessions:18400 },
  { month:'Nov', users:3800, sessions:21200 },
  { month:'Dec', users:4100, sessions:24800 },
  { month:'Jan', users:5200, sessions:31000 },
  { month:'Feb', users:6400, sessions:38200 },
  { month:'Mar', users:8100, sessions:47500 },
];

const TOP_GAMES = [
  { title:'Math Galaxy',     plays:12840, rating:4.9, g:'linear-gradient(135deg,#3B5BDB,#6741D9)', emoji:'🧮' },
  { title:'World Explorer',  plays:10230, rating:4.8, g:'linear-gradient(135deg,#FFD43B,#FF6B35)', emoji:'🌍' },
  { title:'Number Ninja',    plays:9870,  rating:4.9, g:'linear-gradient(135deg,#FF6B35,#E64980)', emoji:'⚡' },
  { title:'Pixel Art Studio',plays:8120,  rating:4.7, g:'linear-gradient(135deg,#E64980,#7C3AED)', emoji:'🖼' },
  { title:'Geo Puzzle',      plays:7640,  rating:4.8, g:'linear-gradient(135deg,#6741D9,#E64980)', emoji:'🗺' },
];

const KPI = [
  { label:'Avg. Session Time', value:'24m 18s', change:'+3m',  up:true,  color:'#6741D9' },
  { label:'Lesson Completion', value:'71%',     change:'+4%',  up:true,  color:'#37B24D' },
  { label:'Churn Rate',        value:'2.4%',    change:'-0.8%',up:true,  color:'#0DCFCF' },
  { label:'NPS Score',         value:'78',      change:'+5',   up:true,  color:'#FFD43B' },
];

const maxUsers = Math.max(...MONTHLY.map(m => m.users));

export default function Reports() {
  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Reports</h1>
          <p>Platform analytics and performance insights — last 6 months.</p>
        </div>
        <button className="admin-btn admin-btn-primary" onClick={() => alert('Exporting report as CSV…')}>
          ⬇ Export Report
        </button>
      </div>

      {/* KPIs */}
      <div className="admin-stats-grid">
        {KPI.map(({ label, value, change, up, color }) => (
          <div key={label} className="admin-stat-card">
            <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:color, borderRadius:'16px 16px 0 0' }} />
            <div className="admin-stat-label">{label}</div>
            <div className="admin-stat-value">{value}</div>
            <div className={`admin-stat-change ${up ? 'up' : 'down'}`}>{up ? '▲' : '▼'} {change} vs last period</div>
          </div>
        ))}
      </div>

      <div className="admin-card-grid">
        {/* Monthly Users Chart */}
        <div className="admin-card">
          <h3 style={{ fontFamily:'Nunito', fontWeight:800, fontSize:15, marginBottom:20 }}>Monthly Active Users</h3>
          <div style={{ display:'flex', alignItems:'flex-end', gap:12, height:140 }}>
            {MONTHLY.map(({ month, users }) => (
              <div key={month} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
                <span style={{ fontSize:10, color:'var(--admin-muted)' }}>{(users/1000).toFixed(1)}k</span>
                <div style={{
                  width:'100%',
                  height: `${(users / maxUsers) * 100}%`,
                  background:'linear-gradient(to top,#3B5BDB,#6741D9)',
                  borderRadius:6,
                  minHeight:8,
                  transition:'height .4s ease',
                }} />
                <span style={{ fontSize:11, color:'var(--admin-muted)' }}>{month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sessions Table */}
        <div className="admin-card">
          <h3 style={{ fontFamily:'Nunito', fontWeight:800, fontSize:15, marginBottom:16 }}>Sessions Overview</h3>
          <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', padding:'8px 0', borderBottom:'1px solid var(--admin-border)', fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.8px', color:'var(--admin-muted)' }}>
              <span>Month</span><span>Users</span><span>Sessions</span>
            </div>
            {MONTHLY.map(({ month, users, sessions }) => (
              <div key={month} style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', padding:'10px 0', borderBottom:'1px solid var(--admin-border)', fontSize:13 }}>
                <span style={{ fontWeight:600 }}>{month} 2024</span>
                <span style={{ fontFamily:'DM Mono' }}>{users.toLocaleString()}</span>
                <span style={{ fontFamily:'DM Mono', color:'var(--admin-muted)' }}>{sessions.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Games */}
      <div className="admin-table-wrap">
        <div className="admin-table-header">
          <h3>Top Performing Games</h3>
          <span style={{ fontSize:12, color:'var(--admin-muted)' }}>By total plays this quarter</span>
        </div>
        <table className="admin-table">
          <thead>
            <tr><th>#</th><th>Game</th><th>Total Plays</th><th>Rating</th><th>Popularity</th></tr>
          </thead>
          <tbody>
            {TOP_GAMES.map(({ title, plays, rating, g, emoji }, i) => (
              <tr key={title}>
                <td style={{ fontFamily:'DM Mono', color:'var(--admin-muted)', fontSize:13 }}>#{i+1}</td>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <div style={{ width:34, height:34, borderRadius:8, background:g, display:'grid', placeItems:'center', fontSize:16 }}>{emoji}</div>
                    <span style={{ fontWeight:600, fontSize:13 }}>{title}</span>
                  </div>
                </td>
                <td style={{ fontFamily:'DM Mono', fontSize:13 }}>{plays.toLocaleString()}</td>
                <td>
                  <span style={{ color:'#FFD43B', fontSize:13 }}>★ {rating}</span>
                </td>
                <td>
                  <div style={{ width:120 }}>
                    <div className="admin-chart-bar">
                      <div className="admin-chart-fill" style={{ width:`${(plays/12840)*100}%`, background:'linear-gradient(90deg,#3B5BDB,#6741D9)' }} />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
