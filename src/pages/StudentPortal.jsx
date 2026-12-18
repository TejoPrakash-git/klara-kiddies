import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, BookOpen, Image, CreditCard, ClipboardCheck, LogOut, PlayCircle } from 'lucide-react';
import Logo from '../components/Logo';
import PortalLogin from '../components/PortalLogin';
import { useSchool } from '../context/SchoolContext';

export default function StudentPortal() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('overview');
  const { students, attendance, homework, leaves, videos, markFeePaid } = useSchool();

  if (!user) {
    return <PortalLogin portalName="Student & Parent Portal" accentColor="purple" demoEmail="aarav.parent@klarakiddies.edu" onLogin={setUser} />;
  }

  const student = students[0];

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC', display: 'flex', flexDirection: 'column' }}>
      <div className="rainbow-bar" />
      <header style={{ background: '#fff', borderBottom: '1px solid var(--border-soft)', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Logo size={32} />
          <span className="badge badge-purple">Student Portal</span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/" className="btn btn-outline" style={{ padding: '7px 13px', fontSize: '0.82rem' }}>Public Site</Link>
          <button className="btn btn-red" style={{ padding: '7px 13px', fontSize: '0.82rem' }} onClick={() => setUser(null)}>
            <LogOut size={14} /> Logout
          </button>
        </div>
      </header>

      <div className="container" style={{ flex: 1, padding: '22px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ fontSize: '1.45rem' }}>{student.name} ({student.admNo})</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{student.className} • Parent: {student.parentName}</p>
          </div>
          <span className={`badge badge-${attendance[student.id] === 'Present' ? 'green' : 'red'}`}>
            Today&apos;s Attendance: {attendance[student.id] || 'Present'}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { id: 'overview', label: 'Attendance & Leave', icon: ClipboardCheck },
            { id: 'homework', label: 'Homework', icon: BookOpen },
            { id: 'media', label: 'Pics & Book Videos', icon: Image },
            { id: 'fees', label: 'Fee & Receipts', icon: CreditCard },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="btn"
              style={{
                background: tab === t.id ? 'var(--kk-purple)' : '#fff',
                color: tab === t.id ? '#fff' : 'var(--text-main)',
                border: '1px solid var(--border-soft)',
                padding: '8px 14px',
                fontSize: '0.86rem',
              }}
            >
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="grid-2">
            <div className="card">
              <h3 style={{ marginBottom: 10 }}>Attendance Report</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: 12 }}>December 2026 Attendance: <strong>96% Present</strong></p>
              <span className="badge badge-green">Parent Notification: Checked in at 09:05 AM</span>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 10 }}>Leave Status</h3>
              {leaves.map((l) => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-soft)' }}>
                  <span>{l.dates} — {l.reason}</span>
                  <span className={`badge badge-${l.status === 'Approved' ? 'green' : 'yellow'}`}>{l.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'homework' && (
          <div className="card">
            <h3 style={{ marginBottom: 12 }}>Assigned Homework</h3>
            {homework.map((h) => (
              <div key={h.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-soft)' }}>
                <strong>{h.title}</strong>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{h.className} • Due: {h.dueDate} • By {h.assignedBy}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'media' && (
          <div className="grid-3">
            {videos.map((v) => (
              <div key={v.id} className="card">
                <span className="badge badge-purple" style={{ marginBottom: 8 }}>{v.dayOfWeek} • {v.topic}</span>
                <h4 style={{ marginBottom: 6 }}>{v.title}</h4>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 10 }}>{v.description}</p>
                <a href={v.videoUrl.replace('/embed/', '/watch?v=')} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ fontSize: '0.82rem' }}>
                  <PlayCircle size={15} /> Watch Video
                </a>
              </div>
            ))}
          </div>
        )}

        {tab === 'fees' && (
          <div className="card">
            <h3 style={{ marginBottom: 10 }}>Fee Summary</h3>
            <p><strong>Plan:</strong> {student.feePlan} • <strong>Transport:</strong> ₹{student.transportFee} • <strong>Day Care:</strong> ₹{student.dayCareFee} • <strong>Discount:</strong> {student.discount}%</p>
            <div style={{ marginTop: 12, display: 'flex', gap: 10, alignItems: 'center' }}>
              <span className={`badge badge-${student.feeStatus === 'Paid' ? 'green' : 'red'}`}>Status: {student.feeStatus}</span>
              {student.feeStatus !== 'Paid' && (
                <button className="btn btn-green" onClick={() => markFeePaid(student.id)}>Pay Online Now</button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
