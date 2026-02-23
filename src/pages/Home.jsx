import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page-content">
      <div className="home-hero">
        <div className="hero-left">
          <h1>Where <span className="c1">Curiosity</span><br />Meets <span className="c2">Learning</span></h1>
          <p className="hero-desc">WonderKids World transforms education into an adventure. Interactive lessons, engaging games, and personalized learning paths for every child.</p>
          <div className="hero-btns">
            <Link to="/games" className="btn-teal">Start Free Trial →</Link>
            <Link to="/videos" className="btn-outline">View Demo</Link>
          </div>
          <div className="hero-stats">
            <div><div className="stat-num">500+</div><div className="stat-label">Learning Activities</div></div>
            <div><div className="stat-num">50K+</div><div className="stat-label">Happy Kids</div></div>
            <div><div className="stat-num">100+</div><div className="stat-label">Educators</div></div>
          </div>
        </div>
        <div className="hero-right">
          <div className="floating-icons">
            <div className="fi fi-1">π</div>
            <div className="fi fi-2">🎨</div>
            <div className="fi fi-3">🔬</div>
            <div className="fi fi-4">📖</div>
          </div>
        </div>
      </div>

      <div className="home-features">
        <div className="section-header">
          <h2>Everything a Kid Needs to Thrive</h2>
          <p>A complete learning ecosystem built for curiosity, creativity, and confidence.</p>
        </div>
        <div className="features-grid">
          {[
            { icon:'🎮', bg:'linear-gradient(135deg,rgba(59,91,219,.25),rgba(103,65,217,.25))', title:'Interactive Games', desc:'500+ educational games across math, science, art, geography, and more.', color:'#0DCFCF', link:'Explore Games', to:'/games' },
            { icon:'🎬', bg:'linear-gradient(135deg,rgba(230,73,128,.25),rgba(255,107,53,.25))', title:'Video Library', desc:'Thousands of engaging educational videos narrated by expert teachers.', color:'#E64980', link:'Watch Videos', to:'/videos' },
            { icon:'📚', bg:'linear-gradient(135deg,rgba(13,207,207,.25),rgba(55,178,77,.25))', title:'Learning Paths', desc:'Personalized curriculum that adapts to each child\'s level and pace.', color:'#37B24D', link:'Start Learning', to:'/learning' },
            { icon:'🏆', bg:'linear-gradient(135deg,rgba(255,212,59,.25),rgba(255,107,53,.25))', title:'Rewards & Badges', desc:'Kids earn stars, badges, and unlock characters as they progress.', color:'#FFD43B', link:'See Rewards', to:'/games' },
          ].map(({ icon, bg, title, desc, color, link, to }) => (
            <Link key={title} to={to} className="feat-card">
              <div className="feat-icon" style={{ background: bg }}>{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className="feat-link" style={{ color }}>{link} →</div>
            </Link>
          ))}
        </div>
      </div>

      <div className="home-how">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Getting started takes just minutes. Learning lasts a lifetime.</p>
        </div>
        <div className="steps">
          {[
            { n:'1', title:'Create Account', desc:'Sign up free in 60 seconds' },
            { n:'2', title:'Pick Subjects',  desc:'Choose what your child loves' },
            { n:'3', title:'Start Exploring',desc:'Play games & watch videos' },
            { n:'4', title:'Track Progress', desc:'See growth in real time' },
          ].map(({ n, title, desc }) => (
            <div key={n} className="step">
              <div className="step-num">{n}</div>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="home-cta">
        <h2>Ready to Make Learning Fun?</h2>
        <p>Join 50,000+ kids already exploring WonderKids World — free for 30 days.</p>
        <Link to="/games" className="btn-white">Start Free Trial →</Link>
      </div>
    </div>
  );
}
