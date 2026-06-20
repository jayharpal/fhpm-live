import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogOut } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  // Check if user is authenticated
  React.useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/admin/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen pt-32 pb-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex justify-end mb-8">
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </button>
          </div>

          <div className="text-center mb-12">
            <h1 className="font-oswald text-4xl font-bold text-green-vogue mb-4">
              Admin Dashboard
            </h1>
            <p className="text-shuttle-gray max-w-2xl mx-auto">
              Welcome to the Fountainhead Project Management admin dashboard.
              Here you can manage projects, careers, and other content.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Projects Management Card */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="font-oswald text-2xl font-semibold text-green-vogue mb-4">
                Projects
              </h2>
              <p className="text-shuttle-gray mb-4">
                Manage and update project listings, images, and details.
              </p>
              <button
                onClick={() => navigate("/admin/projects")}
                className="px-4 py-2 bg-blue-ribbon text-white rounded-lg hover:bg-blue-ribbon/90 transition-colors"
              >
                Manage Projects
              </button>
            </motion.div>

            {/* Careers Management Card */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="font-oswald text-2xl font-semibold text-green-vogue mb-4">
                Careers
              </h2>
              <p className="text-shuttle-gray mb-4">
                Post and manage job listings, applications, and requirements.
              </p>
              <button
                onClick={() => navigate("/admin/careers")}
                className="px-4 py-2 bg-blue-ribbon text-white rounded-lg hover:bg-blue-ribbon/90 transition-colors"
              >
                Manage Careers
              </button>
            </motion.div>

            {/* Testimonials Management Card */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="font-oswald text-2xl font-semibold text-green-vogue mb-4">
                Testimonials
              </h2>
              <p className="text-shuttle-gray mb-4">
                Add and manage client testimonials shown on the testimonial page.
              </p>
              <button
                onClick={() => navigate("/admin/testimonials")}
                className="px-4 py-2 bg-blue-ribbon text-white rounded-lg hover:bg-blue-ribbon/90 transition-colors"
              >
                Manage Testimonials
              </button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="font-oswald text-2xl font-semibold text-green-vogue mb-4">
                Contact Inquiries
              </h2>
              <p className="text-shuttle-gray mb-4">
                View and delete contact form submissions from website visitors.
              </p>
              <button
                onClick={() => navigate("/admin/contact-inquiries")}
                className="px-4 py-2 bg-blue-ribbon text-white rounded-lg hover:bg-blue-ribbon/90 transition-colors"
              >
                Manage Inquiries
              </button>
            </motion.div>

            {/* Company Profile PDF Card */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="font-oswald text-2xl font-semibold text-green-vogue mb-4">
                Company Profile PDF
              </h2>
              <p className="text-shuttle-gray mb-4">
                Upload the company profile PDF downloadable by visitors from the homepage.
              </p>
              <button
                onClick={() => navigate("/admin/company-profile")}
                className="px-4 py-2 bg-blue-ribbon text-white rounded-lg hover:bg-blue-ribbon/90 transition-colors"
              >
                Manage PDF
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
