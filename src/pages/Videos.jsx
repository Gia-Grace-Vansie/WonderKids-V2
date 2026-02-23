import { useState, useMemo } from 'react';
import { VIDEOS } from '../data/data';
import VideoModal from '../components/VideoModal';

const FEATURED = { id:'f', title:'Journey Through the Solar System', emoji:'🚀', desc:'Explore planets, stars and mysteries narrated by award-winning educators.', dur:'22 min', views:'98K', g:'linear-gradient(135deg,#1a0533,#3B5BDB)' };
const CATS = [
  { id:'all',     label:'All' },
  { id:'math',    label:'🧮 Math' },
  { id:'science', label:'🔬 Science' },
  { id:'stories', label:'📖 Stories' },
  { id:'world',   label:'🌍 World' },
  { id:'art',     label:'🎨 Art & Craft' },
];

export default function Videos() {
  const [cat, setCat]     = useState('all');
  const [modal, setModal] = useState(null);
  const filtered = useMemo(() => VIDEOS.filter(v => cat === 'all' || v.cat === cat), [cat]);

  return (
    <div className="page-content">
      <div className="page-hero">
        <div className="pill" style={{ background:'rgba(230,73,128,.2)', color:'#E64980' }}>🎬 Video Library</div>
        <h1>Watch & <span style={{ color:'#E64980' }}>Discover</span></h1>
        <p>Curriculum-aligned videos that make every subject come alive.</p>
      </div>

      <div className="featured-video" onClick={() => setModal(FEATURED)}>
        <div className="fv-bg" style={{ background: FEATURED.g }}><span>{FEATURED.emoji}</span></div>
        <div className="fv-overlay" />
        <div className="fv-play-circle">▶</div>
        <div className="fv-info">
          <span className="fv-badge">⭐ FEATURED THIS WEEK</span>
          <h2>{FEATURED.title}</h2>
          <p>22 min · Science · Ages 6–12 · 98K views</p>
        </div>
      </div>

      <div className="filter-bar">
        {CATS.map(({ id, label }) => (
          <button key={id} className={`chip${cat === id ? ' active' : ''}`} onClick={() => setCat(id)}>{label}</button>
        ))}
      </div>

      <div className="sec-label">{filtered.length} Video{filtered.length !== 1 ? 's' : ''}</div>

      <div className="videos-grid">
        {filtered.map((v, i) => (
          <div key={v.id} className="video-card" style={{ animationDelay:`${i*.05}s` }} onClick={() => setModal(v)}>
            <div className="vthumb" style={{ background: v.g }}>
              <span style={{ position:'relative', zIndex:1 }}>{v.emoji}</span>
              <div className="vt-overlay"><div className="vplay">▶</div></div>
              <span className="vdur">{v.dur}</span>
            </div>
            <div className="video-body">
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
              <div className="vviews">👁 {v.views} views</div>
            </div>
          </div>
        ))}
      </div>

      {modal && <VideoModal video={modal} onClose={() => setModal(null)} />}
    </div>
  );
}
