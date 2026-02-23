import { useState, useMemo } from 'react';
import { COURSES } from '../data/data';

const LEVELS = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

export default function Learning() {
  const [level, setLevel] = useState('All Levels');
  const filtered = useMemo(() => COURSES.filter(c => level === 'All Levels' || c.level === level), [level]);

  return (
    <div className="page-content">
      <div className="page-hero">
        <div className="pill" style={{ background:'rgba(13,207,207,.15)', color:'#0DCFCF' }}>📚 Learning Paths</div>
        <h1>Your Personal <span style={{ color:'#37B24D' }}>Journey</span></h1>
        <p>Structured courses that adapt to your child's level and pace.</p>
      </div>

      <div className="filter-bar">
        {LEVELS.map(l => (
          <button key={l} className={`chip${level === l ? ' active' : ''}`} onClick={() => setLevel(l)}>
            {l === 'Beginner' ? '🟢 ' : l === 'Intermediate' ? '🟡 ' : l === 'Advanced' ? '🔴 ' : ''}{l}
          </button>
        ))}
      </div>
      <div className="sec-label">{filtered.length} Course{filtered.length !== 1 ? 's' : ''}</div>

      <div className="learning-grid">
        {filtered.map((c, i) => (
          <div key={c.title} className="learn-card" style={{ animationDelay:`${i*.07}s` }}>
            <div className="learn-hdr" style={{ background: c.g }}><span style={{ fontSize:52 }}>{c.emoji}</span></div>
            <div className="prog-wrap">
              <div className="prog-label"><span>{c.prog}% Complete</span><span>{c.level}</span></div>
              <div className="prog-bar"><div className="prog-fill" style={{ width:`${c.prog}%`, background:c.bar }} /></div>
            </div>
            <div className="learn-body">
              <h3>{c.title}</h3>
              <div className="learn-meta"><span>📘 {c.lessons} Lessons</span><span>{c.prog > 0 ? 'In progress' : 'Not started'}</span></div>
              <button className="cont-btn" style={{ background:c.g }} onClick={() => alert(`Opening ${c.title}…`)}>
                {c.prog > 0 ? '▶ Continue' : '🚀 Start'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
