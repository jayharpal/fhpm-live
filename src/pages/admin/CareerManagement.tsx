import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Edit, Trash2, Plus, X, ArrowLeft } from "lucide-react";
import { config } from "../../config";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { authenticatedFetch } from "../../utils/auth";

interface Career {
  id: number;
  position: string;
  jobDescription: string;
  email: string;
  category: string;
  location: string;
  qualification: string;
  minimumExperience: string;
  priority: number;
  createdAt: string;
  updatedAt: string;
}

interface CareerResponse {
  data: Career[];
  metadata: {
    currentPage: number;
    perPage: number;
    totalPages: number;
    totalRecords: number;
  };
}

const CareerManagement = () => {
  const navigate = useNavigate();
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCareer, setEditingCareer] = useState<Career | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [formData, setFormData] = useState({
    position: "",
    jobDescription: "",
    email: "",
    category: "FULL TIME",
    location: "",
    qualification: "",
    minimumExperience: "",
    priority: 0,
  });

  const fetchCareers = async (page: number = 1) => {
    try {
      setLoading(true);

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/careers/list?page=${page}&perPage=50&pageName=careerManagement&sort=true`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch careers");
      }

      const data: CareerResponse = await response.json();
      if (page === 1) {
        setCareers(data.data);
      } else {
        setCareers((prev) => [...prev, ...data.data]);
      }
      setTotalRecords(data.metadata.totalRecords);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCareers();
  }, []);

  const handleShowMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchCareers(nextPage);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/careers`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create career");
      }

      await fetchCareers();
      setIsModalOpen(false);
      setFormData({
        position: "",
        jobDescription: "",
        email: "",
        category: "FULL TIME",
        location: "",
        qualification: "",
        minimumExperience: "",
        priority: 0,
      });
      toast.success("Career created successfully");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCareer) return;

    try {
      setLoading(true);

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/careers/${editingCareer.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update career");
      }

      await fetchCareers();
      setIsModalOpen(false);
      setEditingCareer(null);
      setFormData({
        position: "",
        jobDescription: "",
        email: "",
        category: "FULL TIME",
        location: "",
        qualification: "",
        minimumExperience: "",
        priority: 0,
      });
      toast.success("Career updated successfully");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this career?")) return;

    try {
      setLoading(true);

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/careers/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete career");
      }

      await fetchCareers();
      toast.success("Career deleted successfully");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handlePriorityUpdate = async (
    careerId: number,
    newPriority: number
  ) => {
    try {
      setLoading(true);

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/careers/update-priorities`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            careers: [{ id: careerId, priority: newPriority }],
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update priority");
      }

      await fetchCareers();
      toast.success("Priority updated successfully");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (career: Career) => {
    setEditingCareer(career);
    setFormData({
      position: career.position,
      jobDescription: career.jobDescription,
      email: career.email,
      category: career.category,
      location: career.location,
      qualification: career.qualification,
      minimumExperience: career.minimumExperience,
      priority: career.priority,
    });
    setIsModalOpen(true);
  };

  const openCreateModal = () => {
    setEditingCareer(null);
    setFormData({
      position: "",
      jobDescription: "",
      email: "",
      category: "FULL TIME",
      location: "",
      qualification: "",
      minimumExperience: "",
      priority: 0,
    });
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen pt-32 pb-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Dashboard
          </button>

          <div className="flex justify-between items-center mb-8">
            <h1 className="font-oswald text-4xl font-bold text-green-vogue">
              Career Management
            </h1>
            <button
              onClick={openCreateModal}
              className="flex items-center px-4 py-2 bg-blue-ribbon text-white rounded-lg hover:bg-blue-ribbon/90 transition-colors"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Career
            </button>
          </div>

          {loading && careers.length === 0 ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-vogue"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {careers.map((career) => (
                  <motion.div
                    key={career.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h2 className="font-oswald text-2xl font-semibold text-green-vogue">
                        {career.position}
                      </h2>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => openEditModal(career)}
                          className="p-2 text-blue-ribbon hover:bg-blue-ribbon/10 rounded-lg transition-colors"
                        >
                          <Edit className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(career.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 text-shuttle-gray">
                      <p>
                        <span className="font-medium">Category:</span>{" "}
                        {career.category}
                      </p>
                      <p>
                        <span className="font-medium">Location:</span>{" "}
                        {career.location}
                      </p>
                      <p>
                        <span className="font-medium">Email:</span>{" "}
                        {career.email}
                      </p>
                      <p>
                        <span className="font-medium">Qualification:</span>{" "}
                        {career.qualification}
                      </p>
                      <p>
                        <span className="font-medium">Experience:</span>{" "}
                        {career.minimumExperience}
                      </p>
                      <p>
                        <span className="font-medium">Priority:</span>{" "}
                        {career.priority}
                      </p>
                      <p className="line-clamp-3">
                        <span className="font-medium">Description:</span>{" "}
                        {career.jobDescription}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {careers.length < totalRecords && (
                <div className="flex justify-center mt-8">
                  <button
                    onClick={handleShowMore}
                    disabled={loading}
                    className="px-6 py-2 bg-blue-ribbon text-white rounded-lg hover:bg-blue-ribbon/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                  >
                    {loading ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    ) : null}
                    Show More
                  </button>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center pt-32 pb-12 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full flex flex-col max-h-[calc(100vh-12rem)]">
            {/* Fixed Header */}
            <div className="flex justify-between items-center p-3 border-b bg-white rounded-t-xl">
              <h2 className="font-oswald text-xl font-semibold text-green-vogue">
                {editingCareer ? "Edit Career" : "Add New Career"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-shuttle-gray hover:text-green-vogue"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="px-4 py-2">
                <form
                  id={editingCareer ? "editForm" : "createForm"}
                  onSubmit={editingCareer ? handleUpdate : handleCreate}
                  className="space-y-1"
                >
                  <div className="space-y-2">
                    <div>
                      <label
                        htmlFor="position"
                        className="block text-sm font-medium text-gray-700 mb-0.5"
                      >
                        Position
                      </label>
                      <input
                        type="text"
                        id="position"
                        placeholder="Enter position"
                        value={formData.position}
                        onChange={(e) =>
                          setFormData({ ...formData, position: e.target.value })
                        }
                        className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="jobDescription"
                        className="block text-sm font-medium text-gray-700 mb-0.5"
                      >
                        Job Description
                      </label>
                      <textarea
                        id="jobDescription"
                        placeholder="Enter job description"
                        value={formData.jobDescription}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            jobDescription: e.target.value,
                          })
                        }
                        className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        rows={2}
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-0.5"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="category"
                        className="block text-sm font-medium text-gray-700 mb-0.5"
                      >
                        Category
                      </label>
                      <select
                        id="category"
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        required
                      >
                        <option value="FULL TIME">Full Time</option>
                        <option value="PART TIME">Part Time</option>
                        <option value="CONTRACT">Contract</option>
                        <option value="TEMPORARY">Temporary</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="location"
                        className="block text-sm font-medium text-gray-700 mb-0.5"
                      >
                        Location
                      </label>
                      <input
                        type="text"
                        id="location"
                        placeholder="Enter location"
                        value={formData.location}
                        onChange={(e) =>
                          setFormData({ ...formData, location: e.target.value })
                        }
                        className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="qualification"
                        className="block text-sm font-medium text-gray-700 mb-0.5"
                      >
                        Qualification
                      </label>
                      <input
                        type="text"
                        id="qualification"
                        placeholder="Enter qualification"
                        value={formData.qualification}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            qualification: e.target.value,
                          })
                        }
                        className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="minimumExperience"
                        className="block text-sm font-medium text-gray-700 mb-0.5"
                      >
                        Minimum Experience
                      </label>
                      <input
                        type="text"
                        id="minimumExperience"
                        placeholder="Enter minimum experience"
                        value={formData.minimumExperience}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            minimumExperience: e.target.value,
                          })
                        }
                        className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="priority"
                        className="block text-sm font-medium text-gray-700 mb-0.5"
                      >
                        Priority (Higher number = Higher priority)
                      </label>
                      <input
                        type="number"
                        id="priority"
                        placeholder="Enter priority (0-100)"
                        value={formData.priority}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            priority: Math.min(
                              100,
                              Math.max(0, parseInt(e.target.value) || 0)
                            ),
                          })
                        }
                        className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        min="0"
                        max="100"
                        required
                      />
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Fixed Footer */}
            <div className="px-4 py-2 border-t bg-white rounded-b-xl">
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form={editingCareer ? "editForm" : "createForm"}
                  disabled={loading}
                  className="px-4 py-2 bg-blue-ribbon text-white rounded-lg hover:bg-blue-ribbon/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center font-medium shadow-sm"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : null}
                  {editingCareer ? "Update Career" : "Create Career"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerManagement;
