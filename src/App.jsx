import { Routes, Route, Navigate } from 'react-router-dom';
import { SchoolProvider } from './context/SchoolContext';
import PublicWebsite from './pages/PublicWebsite';
import AdminPortal from './pages/AdminPortal';
import TeacherPortal from './pages/TeacherPortal';
import StudentPortal from './pages/StudentPortal';

export default function App() {
  return (
    <SchoolProvider>
      <Routes>
        <Route path="/" element={<PublicWebsite />} />
        <Route path="/admin" element={<AdminPortal />} />
        <Route path="/teacher" element={<TeacherPortal />} />
        <Route path="/student" element={<StudentPortal />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SchoolProvider>
  );
}
