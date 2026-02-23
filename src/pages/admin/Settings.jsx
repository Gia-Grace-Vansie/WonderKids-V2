import { useState } from 'react';

function Toggle({ defaultOn = true }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <label className="toggle">
      <input type="checkbox" checked={on} onChange={() => setOn(o => !o)} />
      <span className="toggle-slider" />
    </label>
  );
}

function SettingRow({ label, desc, control }) {
  return (
    <div className="admin-setting-row">
      <div className="admin-setting-label">
        <h4>{label}</h4>
        {desc && <p>{desc}</p>}
      </div>
      {control}
    </div>
  );
}

export default function Settings() {
  const [siteName, setSiteName] = useState('WonderKids World');
  const [saved, setSaved]       = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Settings</h1>
          <p>Configure platform behaviour, notifications, and security.</p>
        </div>
        <button className="admin-btn admin-btn-primary" onClick={handleSave}>
          {saved ? '✅ Saved!' : '💾 Save Changes'}
        </button>
      </div>

      {/* General */}
      <div className="admin-settings-section">
        <div className="admin-settings-head">
          <h3>🌐 General</h3>
          <p>Basic platform information and branding</p>
        </div>
        <div className="admin-settings-body">
          <SettingRow
            label="Site Name"
            desc="Displayed in the browser tab and emails"
            control={
              <input className="admin-input" style={{ maxWidth:260 }} value={siteName} onChange={e => setSiteName(e.target.value)} />
            }
          />
          <SettingRow
            label="Default Language"
            desc="Language for new users"
            control={
              <select className="admin-select">
                <option>English (US)</option>
                <option>Spanish</option>
                <option>French</option>
                <option>Filipino</option>
              </select>
            }
          />
          <SettingRow
            label="Timezone"
            control={
              <select className="admin-select">
                <option>UTC-8 (Pacific)</option>
                <option>UTC-5 (Eastern)</option>
                <option>UTC+0 (London)</option>
                <option>UTC+8 (Manila)</option>
              </select>
            }
          />
        </div>
      </div>

      {/* Notifications */}
      <div className="admin-settings-section">
        <div className="admin-settings-head">
          <h3>🔔 Notifications</h3>
          <p>Control when and how you receive alerts</p>
        </div>
        <div className="admin-settings-body">
          <SettingRow label="New User Signups"    desc="Notify when a new account is created"          control={<Toggle defaultOn={true} />} />
          <SettingRow label="Weekly Reports"      desc="Send a weekly summary every Monday"             control={<Toggle defaultOn={true} />} />
          <SettingRow label="Game Completions"    desc="Alert when a user completes all game levels"    control={<Toggle defaultOn={false} />} />
          <SettingRow label="System Alerts"       desc="Critical platform errors and downtime warnings" control={<Toggle defaultOn={true} />} />
        </div>
      </div>

      {/* Privacy & Security */}
      <div className="admin-settings-section">
        <div className="admin-settings-head">
          <h3>🔒 Privacy & Security</h3>
          <p>Keep user data safe and control access</p>
        </div>
        <div className="admin-settings-body">
          <SettingRow label="Two-Factor Authentication"   desc="Require 2FA for all admin accounts"          control={<Toggle defaultOn={true} />} />
          <SettingRow label="Session Timeout"             desc="Auto-logout after inactivity"
            control={
              <select className="admin-select">
                <option>30 minutes</option>
                <option>1 hour</option>
                <option>4 hours</option>
                <option>Never</option>
              </select>
            }
          />
          <SettingRow label="COPPA Compliance Mode"       desc="Enforce child privacy regulations (under 13)" control={<Toggle defaultOn={true} />} />
          <SettingRow label="Allow Data Export"           desc="Let users download their own data"             control={<Toggle defaultOn={false} />} />
        </div>
      </div>

      {/* Content */}
      <div className="admin-settings-section">
        <div className="admin-settings-head">
          <h3>🎮 Content Settings</h3>
          <p>Manage game and video availability</p>
        </div>
        <div className="admin-settings-body">
          <SettingRow label="Maintenance Mode"   desc="Take the site offline for updates"           control={<Toggle defaultOn={false} />} />
          <SettingRow label="New User Free Trial" desc="Give new users a 30-day free trial"          control={<Toggle defaultOn={true} />} />
          <SettingRow label="Guest Access"        desc="Allow browsing without an account"           control={<Toggle defaultOn={true} />} />
          <SettingRow
            label="Max Games per Day"
            desc="Limit daily game sessions per child"
            control={
              <select className="admin-select">
                <option>Unlimited</option>
                <option>5 games</option>
                <option>10 games</option>
                <option>20 games</option>
              </select>
            }
          />
        </div>
      </div>

      {/* Danger Zone */}
      <div className="admin-settings-section" style={{ border:'1px solid rgba(230,73,128,.25)' }}>
        <div className="admin-settings-head" style={{ borderBottom:'1px solid rgba(230,73,128,.2)' }}>
          <h3 style={{ color:'#f472b6' }}>⚠️ Danger Zone</h3>
          <p>Irreversible actions — proceed with caution</p>
        </div>
        <div className="admin-settings-body">
          <SettingRow
            label="Reset All User Progress"
            desc="This will permanently delete all game progress for every user"
            control={
              <button className="admin-btn admin-btn-danger"
                onClick={() => confirm('Are you sure? This cannot be undone.') && alert('Progress reset.')}>
                Reset Progress
              </button>
            }
          />
          <SettingRow
            label="Delete All Guest Data"
            desc="Remove all anonymous user sessions and data"
            control={
              <button className="admin-btn admin-btn-danger"
                onClick={() => confirm('Delete all guest data?') && alert('Guest data cleared.')}>
                Delete Data
              </button>
            }
          />
        </div>
      </div>
    </div>
  );
}
