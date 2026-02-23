import { useState, useMemo } from 'react';
import { GAMES } from '../data/data';

const CATS = [
  { id:'all',       label:'All' },
  { id:'math',      label:'🧮 Math' },
  { id:'science',   label:'🔬 Science' },
  { id:'art',       label:'🎨 Art' },
  { id:'reading',   label:'📖 Reading' },
  { id:'geography', label:'🌍 Geography' },
  { id:'music',     label:'🎵 Music' },
];
const BADGE_MAP = { hot:'🔥 HOT', new:'✨ NEW', fav:'⭐ FAV' };

export default function Games() {
  const [cat, setCat]     = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() =>
    GAMES.filter(g =>
      (cat === 'all' || g.cat === cat) &&
      (g.title.toLowerCase().includes(query.toLowerCase()) ||
       g.desc.toLowerCase().includes(query.toLowerCase()))
    ), [cat, query]
  );

  return (
    <div className="page-content">
      <div className="page-hero">
        <div className="pill" style={{ background:'rgba(59,91,219,.2)', color:'#0DCFCF' }}>🎮 Games Library</div>
        <h1>Learn While You <span style={{ color:'#0DCFCF' }}>Play</span></h1>
        <p>Hundreds of curriculum-aligned games across every subject.</p>
      </div>

      <div className="search-wrap">
        <input className="search-input" placeholder="Search games…" value={query} onChange={e => setQuery(e.target.value)} />
      </div>

      <div className="filter-bar">
        {CATS.map(({ id, label }) => (
          <button key={id} className={`chip${cat === id ? ' active' : ''}`} onClick={() => setCat(id)}>{label}</button>
        ))}
      </div>

      <div className="sec-label">{filtered.length} Game{filtered.length !== 1 ? 's' : ''}</div>

      {filtered.length === 0
        ? <div className="no-results">😢 No games found. Try a different search!</div>
        : (
          <div className="games-grid">
            {filtered.map((g, i) => (
              <div key={g.id} className="game-card" style={{ animationDelay: `${i * .05}s` }}>
                <div className="game-thumb" style={{ background: g.g }}>
                  <span style={{ position:'relative', zIndex:1 }}>{g.emoji}</span>
                  {g.badge && <span className={`game-badge badge-${g.badge}`}>{BADGE_MAP[g.badge]}</span>}
                </div>
                <div className="game-body">
                  <h3>{g.title}</h3>
                  <p>{g.desc}</p>
                  <div className="game-meta">
                    <span className="tag">{g.cat[0].toUpperCase() + g.cat.slice(1)} · Ages {g.age}</span>
                    <span className="stars">{'★'.repeat(g.stars)}{'☆'.repeat(5 - g.stars)}</span>
                  </div>
                  <button className="play-btn" style={{ background:g.b, color:g.bc }}
                    onClick={() => alert(`🎮 Launching ${g.title}!`)}>
                    ▶ Play Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      }
    </div>
  );
}
