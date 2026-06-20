import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Edit, Trash2, Plus, X, ArrowLeft } from "lucide-react";
import { config } from "../../config";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { authenticatedFetch } from "../../utils/auth";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  projectName: string;
  projectId?: number | null;
  project?: {
    id: number;
    name: string;
  } | null;
  image: string;
  quote: string;
  priority: number;
  createdAt: string;
  updatedAt: string;
}

interface Project {
  id: number;
  name: string;
}

interface TestimonialResponse {
  data: Testimonial[];
  metadata: {
    currentPage: number;
    perPage: number;
    totalPages: number;
    totalRecords: number;
  };
}

interface ProjectResponse {
  data: Project[];
  metadata: {
    currentPage: number;
    perPage: number;
    totalPages: number;
    totalRecords: number;
  };
}

interface TestimonialFormData {
  name: string;
  role: string;
  projectName: string;
  projectId: number | "";
  quote: string;
  priority: number;
}

const TestimonialManagement = () => {
  const navigate = useNavigate();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(
    null
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [selectedImagePreviewUrl, setSelectedImagePreviewUrl] = useState("");
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>("");
  const [formData, setFormData] = useState<TestimonialFormData>({
    name: "",
    role: "",
    projectName: "",
    projectId: "",
    quote: "",
    priority: 0,
  });

  const buildImageUrl = (url: string) => {
    if (!url) return "";
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }
    return `${config.apiBaseUrl}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  const fetchProjects = async () => {
    try {
      setProjectsLoading(true);

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/projects/list?page=1&perPage=200&sort=true`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch projects");
      }

      const data: ProjectResponse = await response.json();
      setProjects(data.data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setProjectsLoading(false);
    }
  };

  const fetchTestimonials = async (page: number = 1) => {
    try {
      setLoading(true);

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/testimonials/list?page=${page}&perPage=50&sort=true`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch testimonials");
      }

      const data: TestimonialResponse = await response.json();
      if (page === 1) {
        setTestimonials(data.data);
      } else {
        setTestimonials((prev) => [...prev, ...data.data]);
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
    fetchTestimonials();
    fetchProjects();
  }, []);

  useEffect(() => {
    if (!imageFile) {
      setSelectedImagePreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setSelectedImagePreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [imageFile]);

  const handleShowMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchTestimonials(nextPage);
  };

  const buildTestimonialPayload = (requireImage: boolean) => {
    const name = formData.name.trim();
    const role = formData.role.trim();
    const quote = formData.quote.trim();
    const projectName = formData.projectName.trim();
    const hasProjectId = formData.projectId !== "";

    if (name.length < 2) {
      toast.error("Name must be at least 2 characters");
      return null;
    }

    if (!role) {
      toast.error("Role is required");
      return null;
    }

    if (!hasProjectId && !projectName) {
      toast.error("Please select a project");
      return null;
    }

    if (!quote) {
      toast.error("Quote is required");
      return null;
    }

    if (requireImage && !imageFile) {
      toast.error("Please upload testimonial image");
      return null;
    }

    const payload = new FormData();
    payload.append("name", name);
    payload.append("role", role);
    payload.append("quote", quote);
    payload.append("priority", String(formData.priority));

    if (hasProjectId) {
      payload.append("projectId", String(formData.projectId));
    }

    if (projectName) {
      payload.append("projectName", projectName);
    }

    if (imageFile) {
      payload.append("image", imageFile);
    }

    return payload;
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = buildTestimonialPayload(true);
    if (!payload) {
      return;
    }

    try {
      setLoading(true);

      const response = await authenticatedFetch(`${config.apiBaseUrl}/testimonials`, {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create testimonial");
      }

      await fetchTestimonials();
      setIsModalOpen(false);
      setFormData({
        name: "",
        role: "",
        projectName: "",
        projectId: "",
        quote: "",
        priority: 0,
      });
      setImageFile(null);
      setImagePreviewUrl("");
      toast.success("Testimonial created successfully");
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
    if (!editingTestimonial) return;

    const payload = buildTestimonialPayload(false);
    if (!payload) {
      return;
    }

    try {
      setLoading(true);

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/testimonials/${editingTestimonial.id}`,
        {
          method: "PUT",
          body: payload,
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update testimonial");
      }

      await fetchTestimonials();
      setIsModalOpen(false);
      setEditingTestimonial(null);
      setFormData({
        name: "",
        role: "",
        projectName: "",
        projectId: "",
        quote: "",
        priority: 0,
      });
      setImageFile(null);
      setImagePreviewUrl("");
      toast.success("Testimonial updated successfully");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this testimonial?")) {
      return;
    }

    try {
      setLoading(true);

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/testimonials/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete testimonial");
      }

      await fetchTestimonials();
      toast.success("Testimonial deleted successfully");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (testimonial: Testimonial) => {
    const matchedProjectId =
      testimonial.projectId ??
      testimonial.project?.id ??
      projects.find((project) => project.name === testimonial.projectName)?.id ??
      "";

    setEditingTestimonial(testimonial);
    setFormData({
      name: testimonial.name,
      role: testimonial.role,
      projectName: testimonial.projectName,
      projectId: matchedProjectId,
      quote: testimonial.quote,
      priority: testimonial.priority,
    });
    setImageFile(null);
    setImagePreviewUrl(buildImageUrl(testimonial.image));
    setIsModalOpen(true);
  };

  const openCreateModal = () => {
    setEditingTestimonial(null);
    setFormData({
      name: "",
      role: "",
      projectName: "",
      projectId: "",
      quote: "",
      priority: 0,
    });
    setImageFile(null);
    setImagePreviewUrl("");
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
            className="mb-6 flex items-center text-gray-600 transition-colors hover:text-gray-900"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Dashboard
          </button>

          <div className="mb-8 flex items-center justify-between">
            <h1 className="font-oswald text-4xl font-bold text-green-vogue">
              Testimonial Management
            </h1>
            <button
              onClick={openCreateModal}
              className="flex items-center rounded-lg bg-blue-ribbon px-4 py-2 text-white transition-colors hover:bg-blue-ribbon/90"
            >
              <Plus className="mr-2 h-5 w-5" />
              Add Testimonial
            </button>
          </div>

          {loading && testimonials.length === 0 ? (
            <div className="flex justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-green-vogue"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <motion.div
                    key={testimonial.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl bg-white p-6 shadow-md transition-shadow hover:shadow-lg"
                  >
                    <div className="mb-4 flex items-start justify-between">
                      <h2 className="font-oswald text-2xl font-semibold text-green-vogue">
                        {testimonial.name}
                      </h2>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => openEditModal(testimonial)}
                          className="rounded-lg p-2 text-blue-ribbon transition-colors hover:bg-blue-ribbon/10"
                        >
                          <Edit className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(testimonial.id)}
                          className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 text-shuttle-gray">
                      <img
                        src={buildImageUrl(testimonial.image)}
                        alt={testimonial.name}
                        className="h-48 w-full rounded-lg object-cover"
                      />
                      <p>
                        <span className="font-medium">Role:</span> {testimonial.role}
                      </p>
                      <p>
                        <span className="font-medium">Project:</span>{" "}
                        {testimonial.projectName}
                      </p>
                      <p>
                        <span className="font-medium">Priority:</span>{" "}
                        {testimonial.priority}
                      </p>
                      <p className="line-clamp-3">
                        <span className="font-medium">Quote:</span> {testimonial.quote}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {testimonials.length < totalRecords && (
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={handleShowMore}
                    disabled={loading}
                    className="flex items-center rounded-lg bg-blue-ribbon px-6 py-2 text-white transition-colors hover:bg-blue-ribbon/90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loading ? (
                      <div className="mr-2 h-5 w-5 animate-spin rounded-full border-b-2 border-white"></div>
                    ) : null}
                    Show More
                  </button>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-start justify-center bg-black bg-opacity-50 p-4 pb-12 pt-32">
          <div className="flex max-h-[calc(100vh-12rem)] w-full max-w-2xl flex-col rounded-xl bg-white">
            <div className="flex items-center justify-between rounded-t-xl border-b bg-white p-3">
              <h2 className="font-oswald text-xl font-semibold text-green-vogue">
                {editingTestimonial ? "Edit Testimonial" : "Add New Testimonial"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-shuttle-gray hover:text-green-vogue"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-2">
              <form
                id={editingTestimonial ? "editTestimonialForm" : "createTestimonialForm"}
                onSubmit={editingTestimonial ? handleUpdate : handleCreate}
                className="space-y-3"
              >
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 transition-colors focus:border-transparent focus:ring-2 focus:ring-blue-ribbon"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Role <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 transition-colors focus:border-transparent focus:ring-2 focus:ring-blue-ribbon"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Project Name <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.projectId}
                    onChange={(e) => {
                      const selectedId = Number(e.target.value) || "";
                      const selectedProject = projects.find(
                        (project) => project.id === selectedId
                      );

                      setFormData({
                        ...formData,
                        projectId: selectedId,
                        projectName: selectedProject?.name || "",
                      });
                    }}
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 transition-colors focus:border-transparent focus:ring-2 focus:ring-blue-ribbon"
                    required
                    disabled={projectsLoading}
                  >
                    <option value="">
                      {projectsLoading ? "Loading projects..." : "Select project"}
                    </option>
                    {projects.map((project) => (
                      <option key={project.id} value={project.id}>
                        {project.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Image {editingTestimonial ? "(Upload to replace)" : ""} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setImageFile(e.target.files?.[0] || null)
                    }
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 transition-colors focus:border-transparent focus:ring-2 focus:ring-blue-ribbon"
                    required={!editingTestimonial}
                  />
                  {(imageFile || imagePreviewUrl) && (
                    <img
                      src={imageFile ? selectedImagePreviewUrl : imagePreviewUrl}
                      alt="Selected testimonial"
                      className="mt-3 h-32 w-32 rounded-lg object-cover"
                    />
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Priority
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        priority: Number(e.target.value) || 0,
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 transition-colors focus:border-transparent focus:ring-2 focus:ring-blue-ribbon"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Quote <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.quote}
                    onChange={(e) =>
                      setFormData({ ...formData, quote: e.target.value })
                    }
                    rows={5}
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 transition-colors focus:border-transparent focus:ring-2 focus:ring-blue-ribbon"
                    required
                  />
                </div>
              </form>
            </div>

            <div className="flex justify-end gap-3 border-t bg-white p-3 rounded-b-xl">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-shuttle-gray transition-colors hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                form={editingTestimonial ? "editTestimonialForm" : "createTestimonialForm"}
                className="rounded-lg bg-blue-ribbon px-4 py-2 text-white transition-colors hover:bg-blue-ribbon/90"
              >
                {editingTestimonial ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestimonialManagement;
