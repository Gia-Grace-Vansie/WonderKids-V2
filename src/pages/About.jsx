import { Link } from 'react-router-dom';
import { TEAM } from '../data/data';

export default function About() {
  return (
    <div className="page-content">
      <div className="about-hero">
        <div>
          <div className="pill" style={{ background:'rgba(103,65,217,.2)', color:'#a78bfa', marginBottom:18 }}>✨ Our Story</div>
          <h2>Making Every Child a <span style={{ color:'#0DCFCF' }}>Lifelong Learner</span></h2>
          <p>WonderKids World was founded by educators, designers, and parents who believed learning should never feel like a chore. We created a world where curiosity is rewarded and creativity is celebrated.</p>
          <p>Since 2020, we've reached over 50,000 children across 30 countries, partnering with schools, parents, and child development experts to continuously improve our platform.</p>
          <p>Our content is designed with child psychologists to ensure it's developmentally appropriate and genuinely educational — never just screen time for the sake of it.</p>
          <Link to="/contact" className="btn-teal" style={{ marginTop:12 }}>Get in Touch →</Link>
        </div>
        <div className="about-visual">🌍</div>
      </div>

      <div className="section-header" style={{ padding:'0 60px 28px' }}>
        <h2>Meet the Team</h2>
        <p>Passionate educators, designers, and developers building for kids.</p>
      </div>
      <div className="team-grid">
        {TEAM.map(({ avatar, name, role }, i) => (
          <div key={name} className="team-card" style={{ animationDelay:`${i*.07}s` }}>
            <div className="team-avatar">{avatar}</div>
            <h4>{name}</h4>
            <p>{role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
