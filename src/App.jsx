import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import CourseList from './pages/CourseList';
import CourseDetail from './pages/CourseDetail';
import Profile from './pages/Profile';
import AddCourse from './pages/AddCourse';
import ManageCourses from './pages/ManageCourses';
import About from './pages/About';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';
import WhatsAppBotButton from './components/WhatsAppBotButton';
import GanitwalaAIChatbot from './components/GanitwalaAIChatbot';
import SiteLayout from './components/SiteLayout';
import InfoPage from './pages/InfoPage';
import VerifyInternship from './pages/VerifyInternship';
import Settings from './pages/Settings';
import ChangePassword from './pages/ChangePassword';
import ShikshanSahayyaManch from './pages/ShikshanSahayyaManch';
import TermsAndConditions from './pages/TermsAndConditions';
import RefundPolicy from './pages/RefundPolicy';
import FreeMaterial from './pages/FreeMaterial';
import Contact from './pages/Contact';
import EmbraceWellness from './pages/EmbraceWellness';
import CareerCounselling from './pages/CareerCounselling';
import AdmissionCounselling from './pages/AdmissionCounselling';
import KidsSchool from './pages/KidsSchool';
import FoundationMathematics from './pages/FoundationMathematics';
import Internship from './pages/Internship';
import Careers from './pages/Careers';
import InterviewDoneCandidates from './pages/InterviewDoneCandidates';


function AppContent() {
  const location = useLocation();
  const showWhatsAppOnHome = location.pathname === '/' || location.pathname === '/kids-school';

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Login initialMode="signup" />} />
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/kids-school" element={<KidsSchool />} />
          <Route path="/foundational-mathematics" element={<FoundationMathematics />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<CourseList />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/counselling/career" element={<CareerCounselling />} />
          <Route path="/counselling/admission" element={<AdmissionCounselling />} />
          <Route path="/counselling/exam" element={<InfoPage title="Exam Counselling" description="Get exam-specific preparation strategy, attempt planning, and stress management support." />} />
          <Route path="/exam-guide" element={<InfoPage title="Exam Guide" description="Structured exam guidance, timelines, and preparation checkpoints." />} />
          <Route path="/free-material" element={<FreeMaterial />} />
          <Route path="/shikshan-sahayya-manch" element={<ShikshanSahayyaManch />} />
          <Route path="/embrace-wellness" element={<EmbraceWellness />} />
          <Route path="/verify" element={<VerifyInternship />} />
          <Route path="/internship" element={<Internship />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route element={<PrivateRoute />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/my-courses" element={<CourseList />} />
            <Route path="/certificates" element={<InfoPage title="Certificates" description="View and download your issued completion certificates." />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/settings/change-password" element={<ChangePassword />} />
            <Route element={<AdminRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin/interview-done" element={<InterviewDoneCandidates />} />
              <Route path="/add-course" element={<AddCourse />} />
              <Route path="/admin/courses" element={<ManageCourses />} />
              <Route path="/edit-course/:id" element={<AddCourse />} />
            </Route>
          </Route>
        </Route>
      </Routes>
      {showWhatsAppOnHome && <WhatsAppBotButton />}
      {showWhatsAppOnHome && <GanitwalaAIChatbot />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
