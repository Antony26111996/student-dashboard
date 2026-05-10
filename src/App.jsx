import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/layout/ProtectedRoute';
import LoginPage          from './pages/LoginPage';
import StudentDashboard   from './pages/StudentDashboard';
import StudentProfile     from './pages/StudentProfile';
import StudentNotifications from './pages/StudentNotifications';
import StudentEnquiries   from './pages/StudentEnquiries';
import FacultyDashboard   from './pages/FacultyDashboard';
import FacultyProfile     from './pages/FacultyProfile';
import FacultyEnquiries   from './pages/FacultyEnquiries';
import NotFound           from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Student routes */}
      <Route path="/student/dashboard" element={
        <ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>
      } />
      <Route path="/student/profile" element={
        <ProtectedRoute role="student"><StudentProfile /></ProtectedRoute>
      } />
      <Route path="/student/notifications" element={
        <ProtectedRoute role="student"><StudentNotifications /></ProtectedRoute>
      } />
      <Route path="/student/enquiries" element={
        <ProtectedRoute role="student"><StudentEnquiries /></ProtectedRoute>
      } />

      {/* Faculty routes */}
      <Route path="/faculty/dashboard" element={
        <ProtectedRoute role="faculty"><FacultyDashboard /></ProtectedRoute>
      } />
      <Route path="/faculty/profile" element={
        <ProtectedRoute role="faculty"><FacultyProfile /></ProtectedRoute>
      } />
      <Route path="/faculty/enquiries" element={
        <ProtectedRoute role="faculty"><FacultyEnquiries /></ProtectedRoute>
      } />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
