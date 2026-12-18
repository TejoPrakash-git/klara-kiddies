import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, BookOpen, MessageSquare, Send, LogOut, CalendarCheck } from 'lucide-react';
import Logo from '../components/Logo';
import PortalLogin from '../components/PortalLogin';
import { useSchool } from '../context/SchoolContext';

export default function TeacherPortal() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('attendance');
  const {
    students, attendance, setAttendance, homework, addHomework,
    leaves, updateLeaveStatus, whatsappLogs, sendWhatsapp
  } = useSchool();

  const [hwForm, setHwForm] = useState({ className: 'Nursery - Lotus', title: '', dueDate: '2026-12-20', assignedBy: 'Ms. Clara' });
  const [waForm, setWaForm] = useState({ to: 'Meera Sharma', type: 'Birthday Wish', message: 'Happy Birthday wishes from Klara Kiddies!' });

  if (!user) {
    return <PortalLogin portalName="Teacher Portal" accentColor="green" demoEmail="clara@klarakiddies.edu" onLogin={setUser} />;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC', display: 'flex', flexDirection: 'column' }}>
      <div className="rainbow-bar" />
      <header style={{ background: '#fff', borderBottom: '1px solid var(--border-soft)', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Logo size={32} />
          <span className="badge badge-green">Teacher Portal</span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/" className="btn btn-outline" style={{ padding: '7px 13px', fontSize: '0.82rem' }}>Public Site</Link>
          <button className="btn btn-red" style={{ padding: '7px 13px', fontSize: '0.82rem' }} onClick={() => setUser(null)}>
            <LogOut size={14} /> Logout
          </button>
        </div>
      </header>

      <div className="container" style={{ flex: 1, padding: '22px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { id: 'attendance', label: 'Student Attendance', icon: ClipboardCheck },
            { id: 'homework', label: 'Homework & Lesson Plan', icon: BookOpen },
            { id: 'leaves', label: 'Leave Requests', icon: CalendarCheck },
            { id: 'whatsapp', label: 'WhatsApp & Parent Comm', icon: MessageSquare },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="btn"
              style={{
                background: tab === t.id ? 'var(--kk-green)' : '#fff',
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

        {tab === 'attendance' && (
          <div className="card">
            <h3 style={{ marginBottom: 12 }}>Mark Today&apos;s Student Attendance</h3>
            {students.map((s) => (
              <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-soft)' }}>
                <div><strong>{s.name}</strong> <span className="badge badge-blue">{s.className}</span></div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className={`btn ${attendance[s.id] === 'Present' ? 'btn-green' : 'btn-outline'}`} style={{ padding: '5px 12px', fontSize: '0.8rem' }} onClick={() => setAttendance({ ...attendance, [s.id]: 'Present' })}>Present</button>
                  <button className={`btn ${attendance[s.id] === 'Absent' ? 'btn-red' : 'btn-outline'}`} style={{ padding: '5px 12px', fontSize: '0.8rem' }} onClick={() => setAttendance({ ...attendance, [s.id]: 'Absent' })}>Absent</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'homework' && (
          <div className="grid-2">
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Assign Homework / Lesson Plan</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!hwForm.title) return;
                  addHomework(hwForm);
                  setHwForm({ ...hwForm, title: '' });
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <input className="input-field" placeholder="Class" value={hwForm.className} onChange={(e) => setHwForm({ ...hwForm, className: e.target.value })} />
                <input className="input-field" placeholder="Homework / Activity Title" value={hwForm.title} onChange={(e) => setHwForm({ ...hwForm, title: e.target.value })} required />
                <input type="date" className="input-field" value={hwForm.dueDate} onChange={(e) => setHwForm({ ...hwForm, dueDate: e.target.value })} />
                <button type="submit" className="btn btn-green">Assign Homework</button>
              </form>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Recent Homework</h3>
              {homework.map((h) => (
                <div key={h.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-soft)' }}>
                  <strong>{h.title}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{h.className} • Due: {h.dueDate}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'leaves' && (
          <div className="card">
            <h3 style={{ marginBottom: 12 }}>Student Leave Requests</h3>
            {leaves.map((l) => (
              <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-soft)' }}>
                <div>
                  <strong>{l.studentName}</strong> ({l.dates})
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{l.reason}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span className={`badge badge-${l.status === 'Approved' ? 'green' : 'yellow'}`}>{l.status}</span>
                  {l.status === 'Pending' && (
                    <button className="btn btn-green" style={{ padding: '5px 10px', fontSize: '0.78rem' }} onClick={() => updateLeaveStatus(l.id, 'Approved')}>Approve</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'whatsapp' && (
          <div className="grid-2">
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Send WhatsApp Notification</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendWhatsapp(waForm.to, waForm.type, waForm.message);
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <input className="input-field" placeholder="Parent Name" value={waForm.to} onChange={(e) => setWaForm({ ...waForm, to: e.target.value })} />
                <select className="input-field" value={waForm.type} onChange={(e) => setWaForm({ ...waForm, type: e.target.value })}>
                  <option>Admission Update</option>
                  <option>Fee Reminder</option>
                  <option>Leave Status</option>
                  <option>Birthday Wish</option>
                </select>
                <textarea className="input-field" rows={3} value={waForm.message} onChange={(e) => setWaForm({ ...waForm, message: e.target.value })} />
                <button type="submit" className="btn btn-green"><Send size={15} /> Send WhatsApp</button>
              </form>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Sent WhatsApp Logs</h3>
              {whatsappLogs.map((w) => (
                <div key={w.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-soft)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong>{w.to}</strong>
                    <span className="badge badge-green">{w.type}</span>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{w.message}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{w.time}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
