import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider, useAuth, USER_ROLES } from './contexts/AuthContext';
import { StudentProvider } from './contexts/StudentContext';
import { AdminProvider } from './contexts/AdminContext';
import { GlobalAdminProvider } from './contexts/GlobalAdminContext';
import ProtectedRoute from './components/ProtectedRoute';
import NavigationProgress from './components/ui/NavigationProgress';
import Login from './pages/Login';
import StudentLayout from './layouts/StudentLayout';
import AdminLayout from './layouts/AdminLayout';
import GlobalAdminLayout from './layouts/GlobalAdminLayout';
import StudentDashboard from './pages/StudentDashboard';
import MyCourses from './pages/MyCourses';
import CourseLearning from './pages/CourseLearning';
import Certificates from './pages/Certificates';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import AdminCourses from './pages/AdminCourses';
import AddCourse from './pages/AddCourse';
import CourseBuilder from './pages/CourseBuilder';
import AdminCategories from './pages/AdminCategories';
import AdminStudents from './pages/AdminStudents';
import AdminCertificates from './pages/AdminCertificates';
import AdminTickets from './pages/AdminTickets';
import HelpCenter from './pages/HelpCenter';
import GlobalDashboard from './pages/GlobalDashboard';
import GlobalAdmins from './pages/GlobalAdmins';
import GlobalPlatform from './pages/GlobalPlatform';
import GlobalRevenue from './pages/GlobalRevenue';
import GlobalAnalytics from './pages/GlobalAnalytics';
import GlobalSettings from './pages/GlobalSettings';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [pathname]);

  return null;
};

const PrivateRoute = ({ children, allowedRoles }) => {
  return (
    <ProtectedRoute allowedRoles={allowedRoles}>
      {children}
    </ProtectedRoute>
  );
};

const AppRoutes = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <>
      <ScrollToTop />
      <NavigationProgress />
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route
          path="/dashboard"
          element={
            <PrivateRoute allowedRoles={[USER_ROLES.STUDENT]}>
              <StudentProvider>
                <StudentLayout />
              </StudentProvider>
            </PrivateRoute>
          }
        >
          <Route index element={<StudentDashboard />} />
          <Route path="courses" element={<MyCourses />} />
          <Route path="course/:id" element={<CourseLearning />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="help" element={<HelpCenter />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        
        <Route
          path="/admin"
          element={
            <PrivateRoute allowedRoles={[USER_ROLES.ADMIN]}>
              <AdminProvider>
                <AdminLayout />
              </AdminProvider>
            </PrivateRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="courses/new" element={<AddCourse />} />
          <Route path="courses/:id/edit" element={<AddCourse />} />
          <Route path="course/:id" element={<CourseBuilder />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="certificates" element={<AdminCertificates />} />
          <Route path="tickets" element={<AdminTickets />} />
        </Route>
        
        <Route
          path="/global"
          element={
            <PrivateRoute allowedRoles={[USER_ROLES.GLOBAL_ADMIN]}>
              <GlobalAdminProvider>
                <GlobalAdminLayout />
              </GlobalAdminProvider>
            </PrivateRoute>
          }
        >
          <Route index element={<GlobalDashboard />} />
          <Route path="admins" element={<GlobalAdmins />} />
          <Route path="platform" element={<GlobalPlatform />} />
          <Route path="revenue" element={<GlobalRevenue />} />
          <Route path="analytics" element={<GlobalAnalytics />} />
          <Route path="settings" element={<GlobalSettings />} />
        </Route>
        
        <Route
          path="/"
          element={
            isAuthenticated && user ? (
              user.role === USER_ROLES.STUDENT ? (
                <Navigate to="/dashboard" replace />
              ) : user.role === USER_ROLES.ADMIN ? (
                <Navigate to="/admin" replace />
              ) : user.role === USER_ROLES.GLOBAL_ADMIN ? (
                <Navigate to="/global" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
