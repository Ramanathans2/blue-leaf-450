import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MicroLesson from '@pages/MicroLesson';
import Quiz from '@pages/Quiz';
import RoleSelection from '@pages/RoleSelection';
import StudentDashboard from '@pages/StudentDashboard';
import StudentProfile from '@pages/StudentProfile';
import TeacherDashboard from '@pages/TeacherDashboard';
import Lesson from '@pages/Lesson';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Routes>
        <Route path="/" element={<RoleSelection />} />
        <Route path="/microlesson" element={<MicroLesson />} />
        <Route path="/student/quiz/:topicId" element={<Quiz />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/studentprofile" element={<StudentProfile />} />
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        <Route path="/student/lesson/:topicId" element={<Lesson />} />
      </Routes>
    </div>
  );
}

export default App;