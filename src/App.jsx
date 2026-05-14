import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import NavigationBar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './routes/ProtectedRoute';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import AssignmentPage from './pages/AssignmentPage';
import QuizPage from './pages/QuizPage';
import LibraryPage from './pages/LibraryPage';
import StudentLayout from './components/StudentLayout';
import FacultyLayout from './components/FacultyLayout';
import MaterialUpload from './pages/MaterialUpload';
import MaterialList from './pages/MaterialList';
import QuizManagement from './pages/QuizManagement';
import AssignmentManagement from './pages/AssignmentManagement';
import AttendanceManagement from './pages/AttendanceManagement';
import MockTestManagement from './pages/MockTestManagement';
import PreviousPapers from './pages/PreviousPapers';
import SoftwareRequirements from './pages/SoftwareRequirements';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <NavigationBar />
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          
          <Route path="/student" element={
            <ProtectedRoute roles={['Student', 'Admin']}>
              <StudentLayout />
            </ProtectedRoute>
          }>
            <Route index element={<StudentDashboard />} />
            <Route path="notes" element={<MaterialList type="PDF" title="Subject Notes" />} />
            <Route path="video-classes" element={<MaterialList type="Video" title="Video Lectures" />} />
            <Route path="assignments" element={<AssignmentPage />} />
            <Route path="quizzes" element={<QuizPage />} />
            <Route path="mock-tests" element={<QuizPage />} /> {/* Using QuizPage as base for mock tests too */}
            <Route path="library" element={<LibraryPage />} />
            <Route path="attendance" element={<StudentDashboard />} /> {/* Placeholder for now */}
          </Route>
          
          <Route path="/faculty" element={
            <ProtectedRoute roles={['Faculty', 'Admin']}>
              <FacultyLayout />
            </ProtectedRoute>
          }>
            <Route index element={<FacultyDashboard />} />
            <Route path="upload-notes" element={<MaterialUpload />} />
            <Route path="upload-videos" element={<MaterialUpload />} />
            <Route path="assignments" element={<AssignmentManagement />} />
            <Route path="quizzes" element={<QuizManagement />} />
            <Route path="mock-tests" element={<MockTestManagement />} />
            <Route path="attendance" element={<AttendanceManagement />} />
            <Route path="library" element={<MaterialUpload />} />
            <Route path="previous-papers" element={<PreviousPapers />} />
            <Route path="software-requirements" element={<SoftwareRequirements />} />
          </Route>
          
          <Route path="/admin" element={
            <ProtectedRoute roles={['Admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
