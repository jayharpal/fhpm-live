import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Careers from "./pages/Careers";
// import Contact from "./pages/Contact";
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import ProjectManagement from "./pages/admin/ProjectManagement";
import CareerManagement from "./pages/admin/CareerManagement";
import TestimonialManagement from "./pages/admin/TestimonialManagement";
import PublicRouteGuard from "./components/PublicRouteGuard";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./components/NotFound";
import Testimonial from "./pages/Testimonial";
import ContactUs from "./pages/ContactUs";
import ContactInquiryManagement from "./pages/admin/ContactInquiryManagement";
import CompanyProfileManagement from "./pages/admin/CompanyProfileManagement";

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen w-full max-w-[1700px] mx-auto">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <PublicRouteGuard>
                  <Home />
                </PublicRouteGuard>
              }
            />
            <Route
              path="/about"
              element={
                <PublicRouteGuard>
                  <About />
                </PublicRouteGuard>
              }
            />
            <Route
              path="/services"
              element={
                <PublicRouteGuard>
                  <Services />
                </PublicRouteGuard>
              }
            />
            <Route
              path="/projects"
              element={
                <PublicRouteGuard>
                  <Projects />
                </PublicRouteGuard>
              }
            />
            <Route
              path="/projects/:projectId"
              element={
                <PublicRouteGuard>
                  <ProjectDetails />
                </PublicRouteGuard>
              }
            />
            <Route
              path="/careers"
              element={
                <PublicRouteGuard>
                  <Careers />
                </PublicRouteGuard>
              }
            />
            <Route
              path="/testimonial"
              element={
                <PublicRouteGuard>
                  <Testimonial />
                </PublicRouteGuard>
              }
            />
            <Route
              path="/contact"
              element={
                <PublicRouteGuard>
                  <ContactUs />
                </PublicRouteGuard>
              }
            />
            <Route path="/admin/login" element={<Login />} />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard /> 
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/projects"
              element={
                <ProtectedRoute>
                  <ProjectManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/careers"
              element={
                <ProtectedRoute>
                  <CareerManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/testimonials"
              element={
                <ProtectedRoute>
                  <TestimonialManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/contact-inquiries"
              element={
                <ProtectedRoute>
                  <ContactInquiryManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/company-profile"
              element={
                <ProtectedRoute>
                  <CompanyProfileManagement />
                </ProtectedRoute>
              }
            />
            {/* Catch all route for 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
