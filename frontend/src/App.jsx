import StudAllNoticesDetails from './components/StudentDashboardComponent/StudAllNoticesDetails.jsx';
import AllFacultiesDetails from './components/AdminDashboardComponents/AllFacultiesDetails.jsx';
import PendingFeesDetails from './components/AdminDashboardComponents/PendingFeesDetails.jsx';
import AllNoticesDetails from './components/AdminDashboardComponents/AllNoticesDetails.jsx';
import AllStudentDetails from './components/AdminDashboardComponents/AllStudentDetails.jsx';
import SubjectBodyAdmin from './components/AdminDashboardComponents/SubjectBodyAdmin.jsx';
import StudFeeDetails from './components/StudentDashboardComponent/StudFeeDetails.jsx';
import SubjectBody from './components/StudentDashboardComponent/SubjectsBody.jsx';
import StudentDashboard from './pages/Student/StudentDashboard.jsx';
import AdminDashboard from './pages/Admin/AdminDashboard.jsx'
import { Routes, Route } from "react-router-dom";
import Home from './pages/Homepage/Home.jsx';
import About from "./pages/About/About.jsx";
import LoginForm2 from "./pages/Login/LoginForm2.jsx";
import AdminRegistrationForm from "./components/AdminDashboardComponents/AdminRegistrationForm.jsx";
import EnrolledSubjectBody from './components/StudentDashboardComponent/EnrolledSubjectBody.jsx';
import { Toaster } from "react-hot-toast";
import FacultyDashboard from './pages/Faculty/FacultyDashboard.jsx'
import InstructorOfSubjects from './components/FacultyDashboardComponent/InstructorOfSubjects.jsx'
import './App.css';
import AssignmentPage from './components/FacultyDashboardComponent/AssignmentPage.jsx';
import FacultyAllNotices from './components/FacultyDashboardComponent/FacultyAllNotices.jsx';
import AssignmentsPageStud from './components/StudentDashboardComponent/AssignmentPageStud.jsx';

function App() {
  return (
    <>
      <Toaster />
      <Routes>
        {/* Public Pages */}
        <Route path='/' element={<Home/>}/>
        <Route path="/about" element={<About />} />

        {/* Full Page Forms */}
        <Route path="/login" element={<LoginForm2 fullPage />} />
        <Route path="/register" element={<AdminRegistrationForm fullPage />} />
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/allStudents" element={<AllStudentDetails />} />
        <Route path="/admin/allFaculties" element={<AllFacultiesDetails />} />
        <Route path="/admin/pending-fees" element={<PendingFeesDetails />} />
        <Route path="/admin/notice/allNotices" element={<AllNoticesDetails />} />
        <Route path="/admin/subject/all-subjects" element={<SubjectBodyAdmin />} />
        {/* Student Routes */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/notice/allNotices" element={<StudAllNoticesDetails />} />
        <Route path="/student/fee/pending-fees" element={<StudFeeDetails />} />
        <Route path="/student/subjects/all-subjects" element={<SubjectBody/>}></Route>
        <Route path="/student/subjects/enrolled-subjects" element={<EnrolledSubjectBody/>}></Route>
        <Route path="/student/assignment/all-assignment" element={<AssignmentsPageStud/>}></Route>

        {/* Faculty Routes */}
        <Route path="/faculty" element={<FacultyDashboard />} />
        <Route path="/faculty/instructorOf" element={<InstructorOfSubjects />} />
        <Route path="/faculty/notice/allNotices" element={<FacultyAllNotices/>} />
        <Route path="/faculty/assignment/allAssignment" element={<AssignmentPage/>} />



      </Routes>
    </>
  );
}

export default App;