import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Calendar, Video, Users, FileCheck, CreditCard,
  ClipboardCheck, Building2, LogOut, Plus, CheckCircle, Receipt, Bell
} from 'lucide-react';
import Logo from '../components/Logo';
import PortalLogin from '../components/PortalLogin';
import { useSchool } from '../context/SchoolContext';

const ADMIN_TABS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'timetable', label: 'Monthly Timetable', icon: Calendar },
  { id: 'videos', label: '10 Books & Videos', icon: Video },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'admissions', label: 'Admissions', icon: FileCheck },
  { id: 'fees', label: 'Fee Management', icon: CreditCard },
  { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
  { id: 'branches', label: 'Branches', icon: Building2 },
];

export default function AdminPortal() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('overview');
  const {
    books, videos, monthlyActivities, branches, selectedBranchId, setSelectedBranchId,
    students, admissions, attendance, setAttendance, staffAttendance, setStaffAttendance,
    updateActivityDay, addVideo, updateBook, addBook, addStudent, verifyAdmissionDoc, approveAdmission,
    markFeePaid, sendWhatsapp, addBranch
  } = useSchool();

  const [newVideo, setNewVideo] = useState({
    title: '', bookId: 'b1', dayOfWeek: 'Monday', topic: 'Rhymes', duration: '05:00',
    instructor: 'Ms. Clara', videoUrl: 'https://www.youtube.com/embed/yCjJyiqpAuU', description: ''
  });
  const [newStudent, setNewStudent] = useState({
    name: '', dob: '', className: 'Nursery - Lotus', branchId: 'br1', parentName: '',
    phone: '', emergencyContact: '', medicalInfo: '', documents: ['Birth Certificate.pdf'],
    feePlan: 'Monthly', transportFee: 1500, dayCareFee: 0, discount: 0, feeStatus: 'Due'
  });
  const [newBranch, setNewBranch] = useState({ name: '', city: '', students: 0, teachers: 5, feeCollection: 100, attendanceRate: 95, status: 'Active' });
  const [newBook, setNewBook] = useState({ title: '', subject: '', ageGroup: '2–5 yrs', color: 'blue' });
  const [receiptModal, setReceiptModal] = useState(null);

  if (!user) {
    return <PortalLogin portalName="Admin Portal" accentColor="blue" demoEmail="admin@klarakiddies.edu" onLogin={setUser} />;
  }

  const filteredStudents = selectedBranchId === 'all' ? students : students.filter((s) => s.branchId === selectedBranchId);

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC', display: 'flex', flexDirection: 'column' }}>
      <div className="rainbow-bar" />
      <header style={{ background: '#fff', borderBottom: '1px solid var(--border-soft)', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Logo size={32} />
          <span className="badge badge-blue">Admin Portal</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <select className="input-field" style={{ width: 'auto', padding: '7px 12px' }} value={selectedBranchId} onChange={(e) => setSelectedBranchId(e.target.value)}>
            <option value="all">All Branches (Central)</option>
            {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
          <Link to="/" className="btn btn-outline" style={{ padding: '7px 13px', fontSize: '0.82rem' }}>Public Site</Link>
          <button className="btn btn-red" style={{ padding: '7px 13px', fontSize: '0.82rem' }} onClick={() => setUser(null)}>
            <LogOut size={14} /> Logout
          </button>
        </div>
      </header>

      <div className="container" style={{ flex: 1, padding: '22px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Tab Bar */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {ADMIN_TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="btn"
              style={{
                background: tab === t.id ? 'var(--kk-blue)' : '#fff',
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

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="grid-4">
              <div className="card" style={{ borderLeft: '4px solid var(--kk-green)' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>Total Students</div>
                <div style={{ fontSize: '1.9rem', fontWeight: 800 }}>{filteredStudents.length}</div>
              </div>
              <div className="card" style={{ borderLeft: '4px solid var(--kk-orange)' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>Pending Admissions</div>
                <div style={{ fontSize: '1.9rem', fontWeight: 800 }}>{admissions.filter((a) => a.status !== 'Approved').length}</div>
              </div>
              <div className="card" style={{ borderLeft: '4px solid var(--kk-purple)' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>Book Videos</div>
                <div style={{ fontSize: '1.9rem', fontWeight: 800 }}>{videos.length}</div>
              </div>
              <div className="card" style={{ borderLeft: '4px solid var(--kk-blue)' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>Active Branches</div>
                <div style={{ fontSize: '1.9rem', fontWeight: 800 }}>{branches.length}</div>
              </div>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Central Branch Performance</h3>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Branch</th><th>City</th><th>Students</th><th>Teachers</th><th>Fee Collection</th><th>Attendance</th></tr>
                  </thead>
                  <tbody>
                    {branches.map((b) => (
                      <tr key={b.id}>
                        <td style={{ fontWeight: 700 }}>{b.name}</td>
                        <td>{b.city}</td>
                        <td>{b.students}</td>
                        <td>{b.teachers}</td>
                        <td><span className="badge badge-green">{b.feeCollection}%</span></td>
                        <td><span className="badge badge-blue">{b.attendanceRate}%</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* MONTHLY TIMETABLE EDITOR */}
        {tab === 'timetable' && (
          <div className="card">
            <h3 style={{ marginBottom: 6 }}>Edit Whole Present Month Daily Activities</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 16 }}>
              Changes here immediately update the Public Website and Student Portal.
            </p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Date</th><th>Day</th><th>Activity</th><th>Linked Book</th><th>Time</th></tr>
                </thead>
                <tbody>
                  {monthlyActivities.map((d) => (
                    <tr key={d.id}>
                      <td style={{ fontWeight: 700 }}>{d.date}</td>
                      <td>{d.dayName}</td>
                      <td>
                        <input
                          className="input-field"
                          value={d.activity}
                          onChange={(e) => updateActivityDay(d.id, { activity: e.target.value })}
                        />
                      </td>
                      <td>
                        <select
                          className="input-field"
                          value={d.bookId || ''}
                          onChange={(e) => updateActivityDay(d.id, { bookId: e.target.value || null })}
                        >
                          <option value="">None</option>
                          {books.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}
                        </select>
                      </td>
                      <td>
                        <input
                          className="input-field"
                          value={d.time}
                          onChange={(e) => updateActivityDay(d.id, { time: e.target.value })}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 10 BOOKS & VIDEO UPLOAD */}
        {tab === 'videos' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card">
              <h3 style={{ marginBottom: 6 }}>Manage Books ({books.length} Books) — Edit Names &amp; Add More</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: 14 }}>
                Edit any book name below or add a new book. Changes update the Public Website and Timetable immediately.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newBook.title) return;
                  addBook(newBook);
                  setNewBook({ title: '', subject: '', ageGroup: '2–5 yrs', color: 'blue' });
                }}
                className="grid-4"
                style={{ marginBottom: 16 }}
              >
                <input className="input-field" placeholder="New Book Title *" value={newBook.title} onChange={(e) => setNewBook({ ...newBook, title: e.target.value })} required />
                <input className="input-field" placeholder="Subject (e.g. Rhymes)" value={newBook.subject} onChange={(e) => setNewBook({ ...newBook, subject: e.target.value })} />
                <select className="input-field" value={newBook.color} onChange={(e) => setNewBook({ ...newBook, color: e.target.value })}>
                  {['red', 'orange', 'yellow', 'green', 'blue', 'purple'].map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <button type="submit" className="btn btn-green"><Plus size={16} /> Add Book</button>
              </form>
              <div className="grid-2">
                {books.map((b, idx) => (
                  <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 8, border: '1px solid var(--border-soft)', borderRadius: 10 }}>
                    <span className={`badge badge-${b.color}`}>#{idx + 1}</span>
                    <input
                      className="input-field"
                      value={b.title}
                      onChange={(e) => updateBook(b.id, { title: e.target.value })}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid-2">
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Upload Video for Launched Book</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newVideo.title) return;
                  addVideo(newVideo);
                  setNewVideo({ ...newVideo, title: '', description: '' });
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <input className="input-field" placeholder="Video Title" value={newVideo.title} onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })} required />
                <select className="input-field" value={newVideo.bookId} onChange={(e) => setNewVideo({ ...newVideo, bookId: e.target.value })}>
                  {books.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}
                </select>
                <div className="grid-2">
                  <select className="input-field" value={newVideo.dayOfWeek} onChange={(e) => setNewVideo({ ...newVideo, dayOfWeek: e.target.value })}>
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((d) => <option key={d}>{d}</option>)}
                  </select>
                  <input className="input-field" placeholder="Topic (e.g. Rhymes)" value={newVideo.topic} onChange={(e) => setNewVideo({ ...newVideo, topic: e.target.value })} />
                </div>
                <input className="input-field" placeholder="YouTube Embed URL" value={newVideo.videoUrl} onChange={(e) => setNewVideo({ ...newVideo, videoUrl: e.target.value })} />
                <textarea className="input-field" rows={2} placeholder="Short description" value={newVideo.description} onChange={(e) => setNewVideo({ ...newVideo, description: e.target.value })} />
                <button type="submit" className="btn btn-purple"><Plus size={16} /> Upload &amp; Link to Timetable</button>
              </form>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Uploaded Videos ({videos.length})</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 380, overflowY: 'auto' }}>
                {videos.map((v) => (
                  <div key={v.id} style={{ padding: 12, border: '1px solid var(--border-soft)', borderRadius: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong>{v.title}</strong>
                      <span className="badge badge-purple">{v.dayOfWeek}</span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Topic: {v.topic} • {v.instructor}</div>
                  </div>
                ))}
              </div>
            </div>
            </div>
          </div>
        )}

        {/* STUDENT MANAGEMENT */}
        {tab === 'students' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Add Student Profile</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newStudent.name) return;
                  addStudent(newStudent);
                  setNewStudent({ ...newStudent, name: '', parentName: '', phone: '', emergencyContact: '', medicalInfo: '' });
                }}
                className="grid-3"
              >
                <input className="input-field" placeholder="Student Name *" value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} required />
                <input className="input-field" placeholder="Class (e.g. Nursery - Lotus)" value={newStudent.className} onChange={(e) => setNewStudent({ ...newStudent, className: e.target.value })} />
                <input className="input-field" placeholder="Parent Name *" value={newStudent.parentName} onChange={(e) => setNewStudent({ ...newStudent, parentName: e.target.value })} required />
                <input className="input-field" placeholder="Phone *" value={newStudent.phone} onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })} required />
                <input className="input-field" placeholder="Emergency Contact" value={newStudent.emergencyContact} onChange={(e) => setNewStudent({ ...newStudent, emergencyContact: e.target.value })} />
                <input className="input-field" placeholder="Medical Info & Blood Group" value={newStudent.medicalInfo} onChange={(e) => setNewStudent({ ...newStudent, medicalInfo: e.target.value })} />
                <button type="submit" className="btn btn-green"><Plus size={16} /> Add Student</button>
              </form>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Student Directory</h3>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Adm No</th><th>Name</th><th>Class</th><th>Parent</th><th>Emergency</th><th>Medical</th><th>Docs</th></tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((s) => (
                      <tr key={s.id}>
                        <td><span className="badge badge-blue">{s.admNo}</span></td>
                        <td style={{ fontWeight: 700 }}>{s.name}</td>
                        <td>{s.className}</td>
                        <td>{s.parentName}<br /><small>{s.phone}</small></td>
                        <td>{s.emergencyContact}</td>
                        <td>{s.medicalInfo}</td>
                        <td>{s.documents.length} files</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ADMISSIONS */}
        {tab === 'admissions' && (
          <div className="card">
            <h3 style={{ marginBottom: 12 }}>Admissions Pipeline (Verification &rarr; Approval &rarr; Adm No. &amp; Receipt)</h3>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Child</th><th>Program</th><th>Parent</th><th>Docs</th><th>Status</th><th>Adm No</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {admissions.map((a) => (
                    <tr key={a.id}>
                      <td style={{ fontWeight: 700 }}>{a.childName}</td>
                      <td>{a.program}</td>
                      <td>{a.parentName}<br /><small>{a.phone}</small></td>
                      <td>{a.docVerified ? <span className="badge badge-green">Verified</span> : <span className="badge badge-yellow">Pending</span>}</td>
                      <td><span className="badge badge-purple">{a.status}</span></td>
                      <td>{a.admNo || '—'}</td>
                      <td style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {!a.docVerified && (
                          <button className="btn btn-outline" style={{ padding: '5px 10px', fontSize: '0.78rem' }} onClick={() => verifyAdmissionDoc(a.id)}>
                            Verify Docs
                          </button>
                        )}
                        {a.docVerified && a.status !== 'Approved' && (
                          <button className="btn btn-green" style={{ padding: '5px 10px', fontSize: '0.78rem' }} onClick={() => approveAdmission(a.id)}>
                            <CheckCircle size={13} /> Approve &amp; Gen No.
                          </button>
                        )}
                        {a.status === 'Approved' && (
                          <button className="btn btn-primary" style={{ padding: '5px 10px', fontSize: '0.78rem' }} onClick={() => setReceiptModal({ type: 'Admission Receipt', name: a.childName, admNo: a.admNo, amount: '₹5,000 (Registration)' })}>
                            <Receipt size={13} /> Receipt
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* FEE MANAGEMENT */}
        {tab === 'fees' && (
          <div className="card">
            <h3 style={{ marginBottom: 12 }}>Fee Management (Monthly/Yearly, Transport, Daycare, Discount)</h3>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Student</th><th>Plan</th><th>Transport</th><th>Day Care</th><th>Discount</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {filteredStudents.map((s) => (
                    <tr key={s.id}>
                      <td style={{ fontWeight: 700 }}>{s.name}</td>
                      <td>{s.feePlan}</td>
                      <td>₹{s.transportFee}</td>
                      <td>₹{s.dayCareFee}</td>
                      <td>{s.discount}%</td>
                      <td><span className={`badge badge-${s.feeStatus === 'Paid' ? 'green' : 'red'}`}>{s.feeStatus}</span></td>
                      <td style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {s.feeStatus !== 'Paid' && (
                          <>
                            <button className="btn btn-green" style={{ padding: '5px 10px', fontSize: '0.78rem' }} onClick={() => markFeePaid(s.id)}>Mark Paid</button>
                            <button className="btn btn-orange" style={{ padding: '5px 10px', fontSize: '0.78rem' }} onClick={() => sendWhatsapp(s.parentName, 'Fee Reminder', `Fee due reminder for ${s.name}`)}>
                              <Bell size={13} /> Remind
                            </button>
                          </>
                        )}
                        <button className="btn btn-outline" style={{ padding: '5px 10px', fontSize: '0.78rem' }} onClick={() => setReceiptModal({ type: 'Fee Receipt', name: s.name, admNo: s.admNo, amount: `₹${4500 + s.transportFee + s.dayCareFee}` })}>
                          <Receipt size={13} /> Receipt
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ATTENDANCE */}
        {tab === 'attendance' && (
          <div className="grid-2">
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Student Attendance</h3>
              {filteredStudents.map((s) => (
                <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-soft)' }}>
                  <div><strong>{s.name}</strong><div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.className}</div></div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className={`btn ${attendance[s.id] === 'Present' ? 'btn-green' : 'btn-outline'}`} style={{ padding: '5px 10px', fontSize: '0.78rem' }} onClick={() => setAttendance({ ...attendance, [s.id]: 'Present' })}>Present</button>
                    <button className={`btn ${attendance[s.id] === 'Absent' ? 'btn-red' : 'btn-outline'}`} style={{ padding: '5px 10px', fontSize: '0.78rem' }} onClick={() => setAttendance({ ...attendance, [s.id]: 'Absent' })}>Absent</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Staff Attendance</h3>
              {staffAttendance.map((st) => (
                <div key={st.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border-soft)' }}>
                  <strong>{st.name}</strong>
                  <button
                    className={`btn ${st.status === 'Present' ? 'btn-green' : 'btn-red'}`}
                    style={{ padding: '5px 12px', fontSize: '0.78rem' }}
                    onClick={() => setStaffAttendance(staffAttendance.map((x) => x.id === st.id ? { ...x, status: x.status === 'Present' ? 'Absent' : 'Present' } : x))}
                  >
                    {st.status}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BRANCHES */}
        {tab === 'branches' && (
          <div className="grid-2">
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Add New Branch</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newBranch.name) return;
                  addBranch(newBranch);
                  setNewBranch({ ...newBranch, name: '', city: '' });
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <input className="input-field" placeholder="Branch Name" value={newBranch.name} onChange={(e) => setNewBranch({ ...newBranch, name: e.target.value })} required />
                <input className="input-field" placeholder="City" value={newBranch.city} onChange={(e) => setNewBranch({ ...newBranch, city: e.target.value })} required />
                <button type="submit" className="btn btn-primary"><Plus size={16} /> Create Branch</button>
              </form>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Active Branches</h3>
              {branches.map((b) => (
                <div key={b.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-soft)', display: 'flex', justifyContent: 'space-between' }}>
                  <div><strong>{b.name}</strong><div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{b.city}</div></div>
                  <span className="badge badge-green">{b.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Receipt Modal */}
      {receiptModal && (
        <div onClick={() => setReceiptModal(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, zIndex: 50 }}>
          <div className="card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 420, width: '100%' }}>
            <Logo size={30} />
            <h3 style={{ marginTop: 14, marginBottom: 8 }}>{receiptModal.type}</h3>
            <p><strong>Student:</strong> {receiptModal.name}</p>
            <p><strong>Admission No:</strong> {receiptModal.admNo}</p>
            <p><strong>Amount:</strong> {receiptModal.amount}</p>
            <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
            <button className="btn btn-primary" style={{ marginTop: 16, width: '100%' }} onClick={() => setReceiptModal(null)}>Close Receipt</button>
          </div>
        </div>
      )}
    </div>
  );
}
