import { useEffect } from 'react';

export default function VideoModal({ video, onClose }) {
  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', fn);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', fn); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-thumb" style={{ background: video.g }}>
          <span style={{ fontSize: 80 }}>{video.emoji}</span>
          <div className="modal-play"><div className="big-play">▶</div></div>
        </div>
        <h3>{video.title}</h3>
        <p>{video.dur} · {video.desc} · {video.views} views — Tap play to start watching!</p>
      </div>
    </div>
  );
}
