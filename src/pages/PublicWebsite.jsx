import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, Calendar, PlayCircle, Sparkles, Users, MapPin, Phone, Mail,
  CheckCircle2, Award, Heart, ShieldCheck, Clock, ArrowRight
} from 'lucide-react';
import Logo from '../components/Logo';
import { useSchool } from '../context/SchoolContext';

const TABS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About & Programs' },
  { id: 'activities', label: 'Daily Activities' },
  { id: 'books', label: '10 Books & Videos' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'contact', label: 'Branches & Contact' },
];

export default function PublicWebsite() {
  const { books, videos, monthlyActivities, branches, submitAdmission } = useSchool();
  const [activeTab, setActiveTab] = useState('home');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [admForm, setAdmForm] = useState({
    childName: '',
    dob: '',
    program: 'Nursery',
    branchId: 'br1',
    parentName: '',
    phone: '',
  });
  const [admSubmitted, setAdmSubmitted] = useState(false);

  const today = new Date();
  const todayIso = today.toISOString().slice(0, 10);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowIso = tomorrow.toISOString().slice(0, 10);

  const todayActivity = monthlyActivities.find((d) => d.date === todayIso) || monthlyActivities[0];
  const tomorrowActivity = monthlyActivities.find((d) => d.date === tomorrowIso) || monthlyActivities[1];

  const getVideosForDay = (dayName, bookId) => {
    return videos.filter((v) => v.dayOfWeek === dayName || (bookId && v.bookId === bookId));
  };

  const handleAdmSubmit = (e) => {
    e.preventDefault();
    if (!admForm.childName || !admForm.parentName || !admForm.phone) return;
    submitAdmission(admForm);
    setAdmSubmitted(true);
    setAdmForm({ childName: '', dob: '', program: 'Nursery', branchId: 'br1', parentName: '', phone: '' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="rainbow-bar" />

      {/* Top Navigation */}
      <header style={{ background: '#fff', borderBottom: '1px solid var(--border-soft)', position: 'sticky', top: 0, zIndex: 30 }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', flexWrap: 'wrap', gap: 12 }}>
          <Logo />
          <nav style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className="btn"
                style={{
                  padding: '8px 14px',
                  fontSize: '0.88rem',
                  background: activeTab === t.id ? 'var(--kk-blue-soft)' : 'transparent',
                  color: activeTab === t.id ? 'var(--kk-blue)' : 'var(--text-main)',
                }}
              >
                {t.label}
              </button>
            ))}
          </nav>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Link to="/student" className="btn btn-outline" style={{ padding: '7px 13px', fontSize: '0.82rem' }}>Student</Link>
            <Link to="/teacher" className="btn btn-outline" style={{ padding: '7px 13px', fontSize: '0.82rem' }}>Teacher</Link>
            <Link to="/admin" className="btn btn-primary" style={{ padding: '7px 13px', fontSize: '0.82rem' }}>Admin</Link>
          </div>
        </div>
      </header>

      <main className="container" style={{ flex: 1, padding: '28px 20px 56px' }}>
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* Hero */}
            <section
              className="card"
              style={{
                background: 'linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 50%, #FEFCE8 100%)',
                padding: '36px 30px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 24,
                alignItems: 'center',
              }}
            >
              <div>
                <span className="badge badge-purple" style={{ marginBottom: 12 }}>
                  <Sparkles size={14} /> Admissions Open 2026–27
                </span>
                <h1 style={{ fontSize: '2.4rem', lineHeight: 1.15, marginBottom: 14, color: '#0F172A' }}>
                  Where Little Minds <span style={{ color: 'var(--kk-green)' }}>Grow</span>,{' '}
                  <span style={{ color: 'var(--kk-orange)' }}>Play</span> &amp;{' '}
                  <span style={{ color: 'var(--kk-blue)' }}>Shine!</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', marginBottom: 22 }}>
                  Klara Kiddies blends joyful play-based learning, our signature <strong>10-Book Curriculum</strong> with
                  interactive videos, caring teachers, and safe, colorful classrooms across 3 branches.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <button className="btn btn-orange" onClick={() => setActiveTab('admissions')}>
                    Apply for Admission <ArrowRight size={16} />
                  </button>
                  <button className="btn btn-outline" onClick={() => setActiveTab('activities')}>
                    View Today&apos;s Activity
                  </button>
                </div>
              </div>

              {/* Today & Tomorrow Spotlight */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="card" style={{ borderLeft: '5px solid var(--kk-green)', padding: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span className="badge badge-green">Today ({todayActivity.dayName})</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700 }}>{todayActivity.time}</span>
                  </div>
                  <h3 style={{ fontSize: '1.2rem' }}>{todayActivity.activity}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{todayActivity.notes}</p>
                </div>
                <div className="card" style={{ borderLeft: '5px solid var(--kk-blue)', padding: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span className="badge badge-blue">Tomorrow ({tomorrowActivity.dayName})</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700 }}>{tomorrowActivity.time}</span>
                  </div>
                  <h3 style={{ fontSize: '1.2rem' }}>{tomorrowActivity.activity}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{tomorrowActivity.notes}</p>
                </div>
              </div>
            </section>

            {/* Quick Highlights */}
            <section className="grid-4">
              {[
                { icon: BookOpen, title: '10 Launched Books', desc: 'Structured rhymes, numbers, phonics & values.', color: 'red' },
                { icon: PlayCircle, title: 'Video Learning', desc: 'Daily book-linked videos showcased in timetable.', color: 'blue' },
                { icon: ShieldCheck, title: 'Safe & Caring', desc: 'CCTV, medical records & verified staff.', color: 'green' },
                { icon: Users, title: '3 Happy Branches', desc: 'Unified parent & student portal access.', color: 'purple' },
              ].map((item) => (
                <div key={item.title} className="card" style={{ textAlign: 'center' }}>
                  <div className={`badge badge-${item.color}`} style={{ padding: 12, borderRadius: 14, marginBottom: 12 }}>
                    <item.icon size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{item.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                </div>
              ))}
            </section>
          </div>
        )}

        {/* ABOUT & PROGRAMS TAB */}
        {activeTab === 'about' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div className="card">
              <h2 style={{ fontSize: '1.8rem', marginBottom: 8 }}>About Klara Kiddies</h2>
              <p style={{ color: 'var(--text-muted)', maxWidth: 820 }}>
                Founded with love for early childhood education, Klara Kiddies nurtures curiosity, confidence, and kindness
                in children aged 1.8 to 5.5 years. Our curriculum combines Montessori-inspired hands-on play with our
                proprietary 10-Book Series and companion video lessons.
              </p>
            </div>
            <div className="grid-4">
              {[
                { name: 'Playgroup', age: '1.8 – 2.5 Years', color: 'yellow', focus: 'Sensory play, rhymes, social bonding' },
                { name: 'Nursery', age: '2.5 – 3.5 Years', color: 'green', focus: 'Phonics intro, numbers 1–20, art' },
                { name: 'LKG (Junior KG)', age: '3.5 – 4.5 Years', color: 'blue', focus: 'Reading readiness, math, nature' },
                { name: 'UKG (Senior KG)', age: '4.5 – 5.5 Years', color: 'purple', focus: 'Cursive writing, science lab, storytelling' },
              ].map((p) => (
                <div key={p.name} className="card" style={{ borderTop: `4px solid var(--kk-${p.color})` }}>
                  <span className={`badge badge-${p.color}`} style={{ marginBottom: 10 }}>{p.age}</span>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: 6 }}>{p.name}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{p.focus}</p>
                </div>
              ))}
            </div>
            <div className="grid-3">
              <div className="card"><Heart size={20} color="var(--kk-red)" /> <h4 style={{ marginTop: 8 }}>Nutritious Meals &amp; Daycare</h4><p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Flexible daycare hours up to 6:30 PM with warm care.</p></div>
              <div className="card"><Award size={20} color="var(--kk-orange)" /> <h4 style={{ marginTop: 8 }}>1:8 Teacher-Child Ratio</h4><p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Personal attention for every little learner.</p></div>
              <div className="card"><Clock size={20} color="var(--kk-green)" /> <h4 style={{ marginTop: 8 }}>GPS Transport</h4><p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Safe door-to-door van facility with female attendant.</p></div>
            </div>
          </div>
        )}

        {/* DAILY ACTIVITIES (WHOLE PRESENT MONTH TIMETABLE + LINKED VIDEOS) */}
        {activeTab === 'activities' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <h2 style={{ fontSize: '1.75rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Calendar color="var(--kk-blue)" /> Daily Activities — {today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                  Whole-month timetable editable by Admin. Click any day&apos;s linked video to watch!
                </p>
              </div>
              <span className="badge badge-orange">Today: {todayActivity.activity}</span>
            </div>

            <div className="grid-3">
              {monthlyActivities.map((day) => {
                const dayVideos = getVideosForDay(day.dayName, day.bookId);
                const isToday = day.date === todayIso;
                return (
                  <div
                    key={day.id}
                    className="card"
                    style={{
                      border: isToday ? '2px solid var(--kk-green)' : '1px solid var(--border-soft)',
                      background: isToday ? '#F0FDF4' : '#FFFFFF',
                      padding: 16,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span className={`badge badge-${day.color}`}>
                        {day.dayNumber} {today.toLocaleDateString('en-US', { month: 'short' })} • {day.dayName}
                      </span>
                      {isToday && <span className="badge badge-green">TODAY</span>}
                    </div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>{day.activity}</h3>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 10 }}>{day.time}</p>
                    {dayVideos.length > 0 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {dayVideos.slice(0, 2).map((v) => (
                          <button
                            key={v.id}
                            onClick={() => setSelectedVideo(v)}
                            className="btn btn-outline"
                            style={{ justifyContent: 'flex-start', padding: '6px 10px', fontSize: '0.8rem', borderRadius: 10 }}
                          >
                            <PlayCircle size={15} color="var(--kk-red)" /> {v.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 10 BOOKS & VIDEOS TAB */}
        {activeTab === 'books' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="card">
              <h2 style={{ fontSize: '1.75rem', marginBottom: 6 }}>Our {books.length} Launched Books</h2>
              <p style={{ color: 'var(--text-muted)' }}>
                Each book has companion videos created by Klara Kiddies teachers, automatically linked to the Daily Activities timetable.
              </p>
            </div>
            <div className="grid-2">
              {books.map((b, idx) => (
                <div key={b.id} className="card" style={{ borderLeft: `5px solid var(--kk-${b.color})`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <div>
                    <span className={`badge badge-${b.color}`} style={{ marginBottom: 6 }}>Book #{idx + 1} • {b.ageGroup}</span>
                    <h3 style={{ fontSize: '1.1rem' }}>{b.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Subject: {b.subject}</p>
                  </div>
                  <span className="badge badge-blue">
                    {videos.filter((v) => v.bookId === b.id).length} Video(s)
                  </span>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: '1.4rem', marginTop: 8 }}>Uploaded Learning Videos</h3>
            <div className="grid-3">
              {videos.map((v) => (
                <div key={v.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="badge badge-purple">{v.dayOfWeek} • {v.topic}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{v.duration}</span>
                  </div>
                  <h4 style={{ fontSize: '1.08rem' }}>{v.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', flex: 1 }}>{v.description}</p>
                  <button className="btn btn-primary" onClick={() => setSelectedVideo(v)}>
                    <PlayCircle size={16} /> Watch Video
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADMISSIONS TAB */}
        {activeTab === 'admissions' && (
          <div className="card" style={{ maxWidth: 680, margin: '0 auto' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: 6 }}>Online Admission Form</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
              Submit your child&apos;s details. Our Admissions team will verify documents and issue an Admission Number &amp; Receipt.
            </p>
            {admSubmitted && (
              <div className="badge badge-green" style={{ padding: '12px 16px', borderRadius: 12, marginBottom: 16, width: '100%' }}>
                <CheckCircle2 size={18} /> Application submitted! Check status in Admin &rarr; Admissions.
              </div>
            )}
            <form onSubmit={handleAdmSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="grid-2">
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>Child&apos;s Full Name *</label>
                  <input className="input-field" value={admForm.childName} onChange={(e) => setAdmForm({ ...admForm, childName: e.target.value })} required />
                </div>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>Date of Birth *</label>
                  <input type="date" className="input-field" value={admForm.dob} onChange={(e) => setAdmForm({ ...admForm, dob: e.target.value })} required />
                </div>
              </div>
              <div className="grid-2">
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>Program</label>
                  <select className="input-field" value={admForm.program} onChange={(e) => setAdmForm({ ...admForm, program: e.target.value })}>
                    <option>Playgroup</option>
                    <option>Nursery</option>
                    <option>LKG</option>
                    <option>UKG</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>Preferred Branch</label>
                  <select className="input-field" value={admForm.branchId} onChange={(e) => setAdmForm({ ...admForm, branchId: e.target.value })}>
                    {branches.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid-2">
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>Parent / Guardian Name *</label>
                  <input className="input-field" value={admForm.parentName} onChange={(e) => setAdmForm({ ...admForm, parentName: e.target.value })} required />
                </div>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>WhatsApp / Phone Number *</label>
                  <input className="input-field" placeholder="+91 98XXX XXXXX" value={admForm.phone} onChange={(e) => setAdmForm({ ...admForm, phone: e.target.value })} required />
                </div>
              </div>
              <button type="submit" className="btn btn-green" style={{ marginTop: 6 }}>
                Submit Online Admission
              </button>
            </form>
          </div>
        )}

        {/* CONTACT & BRANCHES TAB */}
        {activeTab === 'contact' && (
          <div className="grid-3">
            {branches.map((b, i) => (
              <div key={b.id} className="card" style={{ borderTop: `4px solid var(--kk-${['green', 'blue', 'purple'][i % 3]})` }}>
                <span className="badge badge-green" style={{ marginBottom: 10 }}>{b.status}</span>
                <h3 style={{ fontSize: '1.2rem', marginBottom: 8 }}>{b.name}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                  <MapPin size={15} /> {b.city}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                  <Phone size={15} /> +91 80 4123 456{i + 1}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Mail size={15} /> admissions@klarakiddies.edu
                </p>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Video Player Modal */}
      {selectedVideo && (
        <div
          onClick={() => setSelectedVideo(null)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.65)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, zIndex: 50,
          }}
        >
          <div className="card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 680, width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontSize: '1.25rem' }}>{selectedVideo.title}</h3>
              <button className="btn btn-outline" onClick={() => setSelectedVideo(null)}>Close</button>
            </div>
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: 12, overflow: 'hidden', background: '#000' }}>
              <iframe
                src={selectedVideo.videoUrl}
                title={selectedVideo.title}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                allowFullScreen
              />
            </div>
            <p style={{ marginTop: 12, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{selectedVideo.description}</p>
          </div>
        </div>
      )}

      <footer style={{ background: '#fff', borderTop: '1px solid var(--border-soft)', padding: '20px', textAlign: 'center', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
        © 2026 Klara Kiddies Preschool &amp; Daycare • Portals:{' '}
        <Link to="/admin" style={{ color: 'var(--kk-blue)', fontWeight: 700 }}>/admin</Link> •{' '}
        <Link to="/teacher" style={{ color: 'var(--kk-green)', fontWeight: 700 }}>/teacher</Link> •{' '}
        <Link to="/student" style={{ color: 'var(--kk-purple)', fontWeight: 700 }}>/student</Link>
      </footer>
    </div>
  );
}
