import { createContext, useContext, useState } from 'react';

const SchoolContext = createContext(null);

const INITIAL_BOOKS = [
  { id: 'b1', title: 'Book 1: Joyful Rhymes & Rhythm', subject: 'Rhymes', color: 'red', ageGroup: '2–3 yrs' },
  { id: 'b2', title: 'Book 2: Magic Numbers 1–20', subject: 'Numbers', color: 'blue', ageGroup: '2–4 yrs' },
  { id: 'b3', title: 'Book 3: Phonics Funland A–Z', subject: 'Phonics', color: 'green', ageGroup: '3–5 yrs' },
  { id: 'b4', title: 'Book 4: Colors, Shapes & Patterns', subject: 'Art & Craft', color: 'yellow', ageGroup: '2–4 yrs' },
  { id: 'b5', title: 'Book 5: Little Storytellers', subject: 'Storytelling', color: 'purple', ageGroup: '3–5 yrs' },
  { id: 'b6', title: 'Book 6: My Green Planet', subject: 'Nature & EVS', color: 'green', ageGroup: '3–5 yrs' },
  { id: 'b7', title: 'Book 7: Happy Manners & Values', subject: 'Social Skills', color: 'orange', ageGroup: '2–5 yrs' },
  { id: 'b8', title: 'Book 8: Tiny Scientists Lab', subject: 'Discovery', color: 'blue', ageGroup: '4–5 yrs' },
  { id: 'b9', title: 'Book 9: Music, Dance & Yoga', subject: 'Motor Skills', color: 'purple', ageGroup: '2–5 yrs' },
  { id: 'b10', title: 'Book 10: Pre-Writing & Cursive', subject: 'Writing', color: 'red', ageGroup: '4–5 yrs' },
];

const INITIAL_VIDEOS = [
  {
    id: 'v1',
    title: 'Twinkle Twinkle & Action Rhymes',
    bookId: 'b1',
    dayOfWeek: 'Monday',
    topic: 'Rhymes',
    duration: '04:20',
    instructor: 'Ms. Clara',
    videoUrl: 'https://www.youtube.com/embed/yCjJyiqpAuU',
    description: 'Interactive sing-along from Book 1 with hand gestures for Playgroup & Nursery.',
  },
  {
    id: 'v2',
    title: 'Counting Apples 1 to 10',
    bookId: 'b2',
    dayOfWeek: 'Tuesday',
    topic: 'Numbers',
    duration: '05:10',
    instructor: 'Ms. Priya',
    videoUrl: 'https://www.youtube.com/embed/DR-cfDsHCGA',
    description: 'Visual counting and number recognition from Book 2.',
  },
  {
    id: 'v3',
    title: 'Phonics Sounds A to G',
    bookId: 'b3',
    dayOfWeek: 'Wednesday',
    topic: 'Phonics',
    duration: '06:05',
    instructor: 'Ms. Hannah',
    videoUrl: 'https://www.youtube.com/embed/hq3yfQnllfQ',
    description: 'Jolly phonics sounds and vocabulary from Book 3.',
  },
  {
    id: 'v4',
    title: 'Rainbow Finger Painting',
    bookId: 'b4',
    dayOfWeek: 'Thursday',
    topic: 'Art & Craft',
    duration: '04:45',
    instructor: 'Ms. Clara',
    videoUrl: 'https://www.youtube.com/embed/ybt2jhCQ3lA',
    description: 'Primary & secondary color mixing activity from Book 4.',
  },
  {
    id: 'v5',
    title: 'The Kind Little Lion',
    bookId: 'b5',
    dayOfWeek: 'Friday',
    topic: 'Storytelling',
    duration: '07:15',
    instructor: 'Ms. Priya',
    videoUrl: 'https://www.youtube.com/embed/0o6M4sF4V6w',
    description: 'Moral storytelling with puppets from Book 5.',
  },
  {
    id: 'v6',
    title: 'Morning Kids Yoga & Stretch',
    bookId: 'b9',
    dayOfWeek: 'Saturday',
    topic: 'Motor Skills',
    duration: '05:30',
    instructor: 'Mr. Arjun',
    videoUrl: 'https://www.youtube.com/embed/X655B4ISakg',
    description: 'Fun animal poses and balance exercises from Book 9.',
  },
];

// Generate full current month timetable
function buildCurrentMonthTimetable() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const weekdayTopics = {
    1: { activity: 'Rhymes & Rhythm', bookId: 'b1', time: '09:30 AM – 10:30 AM', color: 'red' },
    2: { activity: 'Numbers & Counting', bookId: 'b2', time: '09:30 AM – 10:30 AM', color: 'blue' },
    3: { activity: 'Phonics & Reading', bookId: 'b3', time: '09:30 AM – 10:30 AM', color: 'green' },
    4: { activity: 'Art, Craft & Colors', bookId: 'b4', time: '09:30 AM – 10:30 AM', color: 'yellow' },
    5: { activity: 'Storytelling & Values', bookId: 'b5', time: '09:30 AM – 10:30 AM', color: 'purple' },
    6: { activity: 'Music, Dance & Yoga', bookId: 'b9', time: '10:00 AM – 11:00 AM', color: 'orange' },
    0: { activity: 'Sunday Holiday', bookId: null, time: 'Closed', color: 'blue' },
  };

  const list = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const dow = dateObj.getDay();
    const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const template = weekdayTopics[dow];
    list.push({
      id: `day-${d}`,
      date: iso,
      dayNumber: d,
      dayName,
      activity: template.activity,
      bookId: template.bookId,
      time: template.time,
      color: template.color,
      notes: dow === 0 ? 'Family Fun Day at Home' : 'Includes Book Video + Hands-on Play',
    });
  }
  return list;
}

const INITIAL_BRANCHES = [
  { id: 'br1', name: 'Klara Kiddies — Sunshine Main', city: 'Bengaluru', students: 142, teachers: 14, feeCollection: 94, attendanceRate: 96, status: 'Active' },
  { id: 'br2', name: 'Klara Kiddies — Rainbow North', city: 'Bengaluru', students: 98, teachers: 10, feeCollection: 89, attendanceRate: 93, status: 'Active' },
  { id: 'br3', name: 'Klara Kiddies — Blossom West', city: 'Mysuru', students: 76, teachers: 8, feeCollection: 91, attendanceRate: 95, status: 'Active' },
];

const INITIAL_STUDENTS = [
  {
    id: 's1',
    admNo: 'KK-2026-001',
    name: 'Aarav Sharma',
    dob: '2022-05-14',
    className: 'Nursery - Lotus',
    branchId: 'br1',
    parentName: 'Rohan & Meera Sharma',
    phone: '+91 98765 43210',
    email: 'meera.sharma@example.com',
    emergencyContact: 'Suresh Sharma (+91 98765 11122)',
    medicalInfo: 'No known allergies. Blood Group: O+',
    documents: ['Birth Certificate.pdf', 'Immunization Card.pdf', 'Parent ID.pdf'],
    feePlan: 'Yearly',
    transportFee: 1500,
    dayCareFee: 2500,
    discount: 10,
    feeStatus: 'Paid',
    birthday: '2022-05-14',
  },
  {
    id: 's2',
    admNo: 'KK-2026-002',
    name: 'Ananya Verma',
    dob: '2021-12-18',
    className: 'LKG - Sunflower',
    branchId: 'br1',
    parentName: 'Vikram & Neha Verma',
    phone: '+91 98111 22334',
    email: 'neha.verma@example.com',
    emergencyContact: 'Kavita Verma (+91 98111 99887)',
    medicalInfo: 'Mild peanut allergy. Blood Group: A+',
    documents: ['Birth Certificate.pdf', 'Address Proof.pdf'],
    feePlan: 'Monthly',
    transportFee: 1500,
    dayCareFee: 0,
    discount: 0,
    feeStatus: 'Due',
    birthday: '2021-12-18',
  },
  {
    id: 's3',
    admNo: 'KK-2026-003',
    name: 'Vihaan Nair',
    dob: '2023-02-10',
    className: 'Playgroup - Butterflies',
    branchId: 'br2',
    parentName: 'Arjun & Divya Nair',
    phone: '+91 99000 55443',
    email: 'divya.nair@example.com',
    emergencyContact: 'Ramesh Nair (+91 99000 11223)',
    medicalInfo: 'Healthy. Blood Group: B+',
    documents: ['Birth Certificate.pdf'],
    feePlan: 'Monthly',
    transportFee: 0,
    dayCareFee: 2500,
    discount: 5,
    feeStatus: 'Paid',
    birthday: '2023-02-10',
  },
];

const INITIAL_ADMISSIONS = [
  {
    id: 'adm1',
    childName: 'Kiara Kapoor',
    dob: '2022-08-22',
    program: 'Nursery',
    branchId: 'br1',
    parentName: 'Siddharth Kapoor',
    phone: '+91 98222 33445',
    docVerified: true,
    status: 'Pending Approval',
    admNo: '',
    submittedAt: '2026-12-17',
  },
  {
    id: 'adm2',
    childName: 'Reyansh Patel',
    dob: '2021-11-05',
    program: 'LKG',
    branchId: 'br2',
    parentName: 'Pooja Patel',
    phone: '+91 97333 44556',
    docVerified: false,
    status: 'Doc Verification',
    admNo: '',
    submittedAt: '2026-12-18',
  },
];

const INITIAL_HOMEWORK = [
  { id: 'hw1', className: 'Nursery - Lotus', title: 'Color the Red Apple (Book 4, Page 12)', dueDate: '2026-12-19', assignedBy: 'Ms. Clara' },
  { id: 'hw2', className: 'LKG - Sunflower', title: 'Trace Numbers 1 to 10 (Book 2, Page 8)', dueDate: '2026-12-20', assignedBy: 'Ms. Priya' },
];

const INITIAL_LEAVES = [
  { id: 'lv1', studentName: 'Aarav Sharma', dates: '2026-12-21 to 2026-12-22', reason: 'Family function', status: 'Approved' },
  { id: 'lv2', studentName: 'Ananya Verma', dates: '2026-12-19', reason: 'Doctor checkup', status: 'Pending' },
];

export function SchoolProvider({ children }) {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [monthlyActivities, setMonthlyActivities] = useState(buildCurrentMonthTimetable);
  const [branches, setBranches] = useState(INITIAL_BRANCHES);
  const [selectedBranchId, setSelectedBranchId] = useState('all');
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [admissions, setAdmissions] = useState(INITIAL_ADMISSIONS);
  const [homework, setHomework] = useState(INITIAL_HOMEWORK);
  const [leaves, setLeaves] = useState(INITIAL_LEAVES);
  const [attendance, setAttendance] = useState({
    s1: 'Present',
    s2: 'Present',
    s3: 'Absent',
  });
  const [staffAttendance, setStaffAttendance] = useState([
    { id: 'st1', name: 'Ms. Clara (Head Teacher)', branchId: 'br1', status: 'Present' },
    { id: 'st2', name: 'Ms. Priya (LKG Teacher)', branchId: 'br1', status: 'Present' },
    { id: 'st3', name: 'Mr. Arjun (Activity Coach)', branchId: 'br2', status: 'Present' },
  ]);
  const [whatsappLogs, setWhatsappLogs] = useState([
    { id: 'w1', to: 'Meera Sharma', type: 'Birthday Wish', message: 'Happy Birthday wishes from Klara Kiddies!', time: 'Today, 09:00 AM' },
    { id: 'w2', to: 'Neha Verma', type: 'Fee Reminder', message: 'Gentle reminder: Monthly fee for December is due.', time: 'Yesterday, 04:15 PM' },
  ]);

  // Actions
  const updateActivityDay = (dayId, updates) => {
    setMonthlyActivities((prev) =>
      prev.map((d) => (d.id === dayId ? { ...d, ...updates } : d))
    );
  };

  const addVideo = (video) => {
    setVideos((prev) => [{ ...video, id: `v-${Date.now()}` }, ...prev]);
  };

  const updateBook = (bookId, updates) => {
    setBooks((prev) => prev.map((b) => (b.id === bookId ? { ...b, ...updates } : b)));
  };

  const addBook = (book) => {
    setBooks((prev) => [...prev, { ...book, id: `b-${Date.now()}` }]);
  };

  const addStudent = (student) => {
    const admNo = `KK-2026-${String(students.length + 1).padStart(3, '0')}`;
    setStudents((prev) => [{ ...student, id: `s-${Date.now()}`, admNo }, ...prev]);
  };

  const submitAdmission = (form) => {
    setAdmissions((prev) => [
      {
        ...form,
        id: `adm-${Date.now()}`,
        docVerified: false,
        status: 'Doc Verification',
        admNo: '',
        submittedAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
  };

  const verifyAdmissionDoc = (id) => {
    setAdmissions((prev) =>
      prev.map((a) => (a.id === id ? { ...a, docVerified: true, status: 'Pending Approval' } : a))
    );
  };

  const approveAdmission = (id) => {
    const genNo = `KK-2026-${String(students.length + admissions.length + 10).padStart(3, '0')}`;
    setAdmissions((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Approved', admNo: genNo } : a))
    );
  };

  const markFeePaid = (studentId) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, feeStatus: 'Paid' } : s))
    );
  };

  const addHomework = (hw) => {
    setHomework((prev) => [{ ...hw, id: `hw-${Date.now()}` }, ...prev]);
  };

  const updateLeaveStatus = (id, status) => {
    setLeaves((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  };

  const sendWhatsapp = (to, type, message) => {
    setWhatsappLogs((prev) => [
      { id: `w-${Date.now()}`, to, type, message, time: 'Just now' },
      ...prev,
    ]);
  };

  const addBranch = (branch) => {
    setBranches((prev) => [...prev, { ...branch, id: `br-${Date.now()}` }]);
  };

  return (
    <SchoolContext.Provider
      value={{
        books,
        videos,
        monthlyActivities,
        branches,
        selectedBranchId,
        setSelectedBranchId,
        students,
        admissions,
        homework,
        leaves,
        attendance,
        setAttendance,
        staffAttendance,
        setStaffAttendance,
        whatsappLogs,
        updateActivityDay,
        addVideo,
        updateBook,
        addBook,
        addStudent,
        submitAdmission,
        verifyAdmissionDoc,
        approveAdmission,
        markFeePaid,
        addHomework,
        updateLeaveStatus,
        sendWhatsapp,
        addBranch,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  return useContext(SchoolContext);
}
