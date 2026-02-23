import { useMemo } from 'react';

const COLORS = ['#3B5BDB','#6741D9','#0DCFCF','#E64980','#FFD43B','#37B24D'];

export default function Bubbles() {
  const bubbles = useMemo(() =>
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      size: Math.random() * 220 + 80,
      left: Math.random() * 100,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      duration: Math.random() * 18 + 10,
      delay: Math.random() * 12,
    })), []
  );

  return (
    <div className="bubbles">
      {bubbles.map(({ id, size, left, color, duration, delay }) => (
        <div key={id} className="bubble" style={{
          width: size, height: size, left: `${left}%`,
          background: color,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        }} />
      ))}
    </div>
  );
}
