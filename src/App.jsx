import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import React from 'react';

// Public pages
import Main from './components/main';
import Chat from './components/chat';
import Institutional_Background from './components/Contents/Institutional_Background';
import Curricular_Programs from './components/Contents/Curricular_Programs';
import Admission_and_Retention_Policies from './components/Contents/Admission_and_Retention_Policies';
import Academic_Information from './components/Contents/Academic_Information';
import ManagementoftheOfficeofStudentServicesandAffairs 
  from './components/Contents/Management_of_the_Office_of_Student_Services_and_Affairs';

// Admin pages
import Login from './components/admin/login';
import Dashboard from './components/admin/dashboard';

// ────────────────────────────────────────────────
//   Private Route Wrapper (protects all admin routes)
// ────────────────────────────────────────────────
const PrivateRoute = () => {
  const isAuthenticated = !!localStorage.getItem('adminToken'); // or 'token', 'authToken', etc.

  return isAuthenticated ? <Outlet /> : <Navigate to="/admin" replace />;
};

// Optional: 404 page (you can create a real NotFound component later)
const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-100">
    <div className="text-center">
      <h1 className="text-6xl font-bold text-gray-800">404</h1>
      <p className="mt-4 text-xl text-gray-600">Page not found</p>
      <a href="/" className="mt-6 inline-block px-6 py-3 bg-[#3eb489] text-white rounded-lg">
        Back to Home
      </a>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Main />} />
        <Route path="/chat" element={<Chat />} />

        {/* Content pages (public) */}
        <Route path="/institutional-background" element={<Institutional_Background />} />
        <Route path="/curricular-programs" element={<Curricular_Programs />} />
        <Route path="/admission-and-retention-policies" element={<Admission_and_Retention_Policies />} />
        <Route path="/academic-information" element={<Academic_Information />} />
        <Route 
          path="/management-of-the-office-of-student-services-and-affairs" 
          element={<ManagementoftheOfficeofStudentServicesandAffairs />} 
        />

        {/* Admin login (public) */}
        <Route path="/admin" element={<Login />} />

        {/* Protected admin area */}
        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          {/* You can add more admin routes here later, e.g. */}
          {/* <Route path="/dashboard/users" element={<AdminUsers />} /> */}
          {/* <Route path="/dashboard/settings" element={<AdminSettings />} /> */}
        </Route>

        {/* Catch-all / 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;