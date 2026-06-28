import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout Wrappers
import MainLayout from './layouts/MainLayout';

// Real Connected Pages
import Home from './pages/Home';
import Login from './pages/Login';
import ReportBullying from './pages/ReportBullying';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import CounselorDashboard from './pages/CounselorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Application Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Protected System Portal Routes */}
        <Route path="/report" element={<ReportBullying />} />
        <Route path="/dashboard/student" element={<StudentDashboard />} />
        <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
        <Route path="/dashboard/counselor" element={<CounselorDashboard />} />
        <Route path="/dashboard/admin" element={<AdminDashboard />} />

        {/* Fallback Error Route */}
        <Route path="*" element={<MainLayout><NotFound /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;