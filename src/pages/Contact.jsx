import { useState } from 'react';

const CONTACT_ITEMS = [
  { icon:'📧', label:'Email',  val:'hello@wonderkidsworld.com', bg:'rgba(59,91,219,.2)' },
  { icon:'📞', label:'Phone',  val:'+1 (800) 555-KIDS',         bg:'rgba(13,207,207,.2)' },
  { icon:'📍', label:'Office', val:'123 Wonder Lane, San Francisco, CA', bg:'rgba(230,73,128,.2)' },
  { icon:'🕐', label:'Hours',  val:'Mon–Fri, 9am–6pm PST',      bg:'rgba(255,212,59,.2)' },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', subject:'', message:'' });
  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <div className="page-content">
      <div className="page-hero">
        <div className="pill" style={{ background:'rgba(55,178,77,.2)', color:'#37B24D' }}>💬 Get in Touch</div>
        <h1>We'd Love to <span style={{ color:'#0DCFCF' }}>Hear</span> From You</h1>
        <p>Questions, feedback, or partnership inquiries — we're here to help.</p>
      </div>

      <div className="contact-wrap">
        <div className="contact-info">
          <h2>Let's Connect</h2>
          <p>Our team typically responds within 24 hours. We love hearing from the WonderKids community!</p>
          {CONTACT_ITEMS.map(({ icon, label, val, bg }) => (
            <div key={label} className="ci">
              <div className="ci-icon" style={{ background:bg }}>{icon}</div>
              <div><div className="ci-label">{label}</div><div className="ci-val">{val}</div></div>
            </div>
          ))}
        </div>

        <div className="contact-form">
          <h3>Send a Message</h3>
          {submitted ? (
            <div className="form-success">
              <div className="sicon">🎉</div>
              <h4>Message Sent!</h4>
              <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
              <div className="form-row">
                <div className="fg"><label>First Name</label><input className="fi-input" name="firstName" placeholder="Jane" value={form.firstName} onChange={onChange} required /></div>
                <div className="fg"><label>Last Name</label><input className="fi-input" name="lastName" placeholder="Doe" value={form.lastName} onChange={onChange} required /></div>
              </div>
              <div className="fg"><label>Email</label><input type="email" className="fi-input" name="email" placeholder="jane@example.com" value={form.email} onChange={onChange} required /></div>
              <div className="fg"><label>Subject</label><input className="fi-input" name="subject" placeholder="How can we help?" value={form.subject} onChange={onChange} required /></div>
              <div className="fg"><label>Message</label><textarea className="fi-input" name="message" placeholder="Write your message here…" value={form.message} onChange={onChange} required /></div>
              <button type="submit" className="submit-btn">Send Message 🚀</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
