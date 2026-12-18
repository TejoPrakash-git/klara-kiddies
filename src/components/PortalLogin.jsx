import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ArrowLeft } from 'lucide-react';
import Logo from './Logo';

export default function PortalLogin({ portalName, accentColor, demoEmail, onLogin }) {
  const [email, setEmail] = useState(demoEmail);
  const [password, setPassword] = useState('klara2026');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ email });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>
      <div className="rainbow-bar" />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <div className="card" style={{ maxWidth: 420, width: '100%', padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <Logo size={34} />
            <Link to="/" className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
              <ArrowLeft size={14} /> Website
            </Link>
          </div>
          <span className={`badge badge-${accentColor}`} style={{ marginBottom: 10 }}>
            <Lock size={13} /> {portalName} Login
          </span>
          <h2 style={{ fontSize: '1.5rem', marginBottom: 6 }}>Welcome back!</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 18 }}>
            Sign in to access the Klara Kiddies {portalName}.
          </p>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>Email / ID</label>
              <input className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>Password</label>
              <input type="password" className="input-field" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className={`btn btn-${accentColor === 'blue' ? 'primary' : accentColor}`} style={{ marginTop: 6 }}>
              Sign In to {portalName}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
