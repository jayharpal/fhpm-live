import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Edit, Trash2, Plus, X, ArrowLeft } from "lucide-react";
import { config } from "../../config";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { authenticatedFetch } from "../../utils/auth";

interface Project {
  id: number;
  name: string;
  description: string;
  type: string;
  location: string;
  client: string;
  architect: string;
  area: string;
  imageUrls: string[];
  threeDImage?: string;
  isShowSlider: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ProjectFormData {
  name: string;
  description: string;
  type: string;
  location: string;
  client: string;
  architect: string;
  area: string;
  isShowSlider: boolean;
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

const ProjectManagement = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [galleryImageFiles, setGalleryImageFiles] = useState<File[]>([]);
  const [selectedMainPreviewUrl, setSelectedMainPreviewUrl] = useState("");
  const [selectedGalleryPreviewUrls, setSelectedGalleryPreviewUrls] = useState<string[]>([]);
  const [existingMainPreviewUrl, setExistingMainPreviewUrl] = useState("");
  const [existingGalleryPreviewUrls, setExistingGalleryPreviewUrls] = useState<string[]>([]);
  const [formData, setFormData] = useState<ProjectFormData>({
    name: "",
    description: "",
    type: "Hospitality",
    location: "",
    client: "",
    architect: "",
    area: "",
    isShowSlider: false,
  });

  const buildImageUrl = (url: string) => {
    if (!url) return "";
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }
    return `${config.apiBaseUrl}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  useEffect(() => {
    if (!mainImageFile) {
      setSelectedMainPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(mainImageFile);
    setSelectedMainPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [mainImageFile]);

  useEffect(() => {
    if (!galleryImageFiles.length) {
      setSelectedGalleryPreviewUrls([]);
      return;
    }

    const objectUrls = galleryImageFiles.map((file) => URL.createObjectURL(file));
    setSelectedGalleryPreviewUrls(objectUrls);

    return () => {
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [galleryImageFiles]);

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      type: "Hospitality",
      location: "",
      client: "",
      architect: "",
      area: "",
      isShowSlider: false,
    });
    setMainImageFile(null);
    setGalleryImageFiles([]);
    setExistingMainPreviewUrl("");
    setExistingGalleryPreviewUrls([]);
  };

  const buildProjectPayload = (requireImages: boolean) => {
    const name = formData.name.trim();
    const description = formData.description.trim();
    const location = formData.location.trim();
    const client = formData.client.trim();
    const architect = formData.architect.trim();
    const area = formData.area.trim();

    if (!name) {
      toast.error("Project name is required");
      return null;
    }

    if (!description) {
      toast.error("Description is required");
      return null;
    }

    if (!location || !client || !architect || !area) {
      toast.error("Please fill all required project fields");
      return null;
    }

    if (requireImages && !mainImageFile) {
      toast.error("Main project image is required");
      return null;
    }

    if (requireImages && galleryImageFiles.length === 0) {
      toast.error("At least one gallery image is required");
      return null;
    }

    const payload = new FormData();
    payload.append("name", name);
    payload.append("description", description);
    payload.append("type", formData.type);
    payload.append("location", location);
    payload.append("client", client);
    payload.append("architect", architect);
    payload.append("area", area);
    payload.append("isShowSlider", String(formData.isShowSlider));

    if (mainImageFile) {
      payload.append("threeDImage", mainImageFile);
    }

    galleryImageFiles.forEach((file) => {
      payload.append("imageUrls", file);
    });

    return payload;
  };

  const fetchProjects = async (page: number = 1) => {
    try {
      setLoading(true);
      setError("");

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/projects/list?page=${page}&perPage=50`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch projects");
      }

      const data: ProjectResponse = await response.json();
      if (page === 1) {
        setProjects(data.data);
      } else {
        setProjects((prev) => [...prev, ...data.data]);
      }
      setTotalRecords(data.metadata.totalRecords);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleShowMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchProjects(nextPage);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = buildProjectPayload(true);
      if (!payload) return;

      setLoading(true);
      setError("");

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/projects`,
        {
          method: "POST",
          body: payload,
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create project");
      }

      await fetchProjects();
      setIsModalOpen(false);
      resetForm();
      toast.success("Project created successfully");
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
    if (!editingProject) return;

    try {
      const payload = buildProjectPayload(false);
      if (!payload) return;

      setLoading(true);
      setError("");

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/projects/${editingProject.id}`,
        {
          method: "PUT",
          body: payload,
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update project");
      }

      await fetchProjects();
      setIsModalOpen(false);
      setEditingProject(null);
      resetForm();
      toast.success("Project updated successfully");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this project?"))
      return;

    try {
      setLoading(true);
      setError("");

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/projects/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete project");
      }

      await fetchProjects();
      toast.success("Project deleted successfully");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (project: Project) => {
    setEditingProject(project);
    setFormData({
      name: project.name,
      description: project.description,
      type: project.type,
      location: project.location,
      client: project.client,
      architect: project.architect,
      area: project.area,
      isShowSlider: project.isShowSlider,
    });
    setMainImageFile(null);
    setGalleryImageFiles([]);
    setExistingMainPreviewUrl(buildImageUrl(project.threeDImage || ""));
    setExistingGalleryPreviewUrls(project.imageUrls.map((url) => buildImageUrl(url)));
    setIsModalOpen(true);
  };

  const openCreateModal = () => {
    setEditingProject(null);
    resetForm();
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
              Project Management
            </h1>
            <button
              onClick={openCreateModal}
              className="flex items-center px-4 py-2 bg-blue-ribbon text-white rounded-lg hover:bg-blue-ribbon/90 transition-colors"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Project
            </button>
          </div>

          {loading && projects.length === 0 ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-vogue"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h2 className="font-oswald text-2xl font-semibold text-green-vogue">
                        {project.name}
                      </h2>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => openEditModal(project)}
                          className="p-2 text-blue-ribbon hover:bg-blue-ribbon/10 rounded-lg transition-colors"
                        >
                          <Edit className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(project.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 text-shuttle-gray">
                      <img
                        src={buildImageUrl(project.threeDImage || project.imageUrls?.[0] || "")}
                        alt={project.name}
                        className="h-48 w-full rounded-lg object-cover"
                      />
                      <p>
                        <span className="font-medium">Type:</span>{" "}
                        {project.type}
                      </p>
                      <p>
                        <span className="font-medium">Show In Slider:</span>{" "}
                        {project.isShowSlider ? "Yes" : "No"}
                      </p>
                      <p>
                        <span className="font-medium">Location:</span>{" "}
                        {project.location}
                      </p>
                      <p>
                        <span className="font-medium">Client:</span>{" "}
                        {project.client}
                      </p>
                      <p>
                        <span className="font-medium">Architect:</span>{" "}
                        {project.architect}
                      </p>
                      <p className="line-clamp-3">
                        <span className="font-medium">Description:</span>{" "}
                        {project.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {projects.length < totalRecords && (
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
                {editingProject ? "Edit Project" : "Add New Project"}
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
                  id={editingProject ? "editForm" : "createForm"}
                  onSubmit={editingProject ? handleUpdate : handleCreate}
                  className="space-y-1"
                >
                  <div className="space-y-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-0.5"
                      >
                        Project Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        placeholder="Enter project name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="type"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Project Type <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="type"
                          value={formData.type}
                          onChange={(e) =>
                            setFormData({ ...formData, type: e.target.value })
                          }
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                          required
                        >
                          <option value="Hospitality">Hospitality</option>
                          <option value="Residential">Residential</option>
                          <option value="Commercial">Commercial</option>
                          <option value="Industrial">Industrial</option>
                          <option value="Institutional">Institutional</option>
                          <option value="Specialised Building">
                            Specialised Building
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="location"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Location <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="location"
                          placeholder="Enter location"
                          value={formData.location}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              location: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="client"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Client <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="client"
                          placeholder="Enter client name"
                          value={formData.client}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              client: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="architect"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Architect <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="architect"
                          placeholder="Enter architect name"
                          value={formData.architect}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              architect: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="description"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Description{" "}
                        {!editingProject && (
                          <span className="text-red-500">*</span>
                        )}
                      </label>
                      <textarea
                        id="description"
                        placeholder="Enter project description"
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            description: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        rows={2}
                        required={!editingProject}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="area"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Project Area <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="area"
                        placeholder="Enter project area"
                        value={formData.area}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            area: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        rows={2}
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="imageUrls"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Gallery Images {editingProject ? "(Upload to replace)" : ""} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="file"
                        id="imageUrls"
                        accept="image/*"
                        multiple
                        onChange={(e) =>
                          setGalleryImageFiles(Array.from(e.target.files || []))
                        }
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        required={!editingProject}
                      />
                      {(selectedGalleryPreviewUrls.length > 0 || existingGalleryPreviewUrls.length > 0) && (
                        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
                          {(selectedGalleryPreviewUrls.length > 0
                            ? selectedGalleryPreviewUrls
                            : existingGalleryPreviewUrls
                          ).map((url, index) => (
                            <img
                              key={`${url}-${index}`}
                              src={url}
                              alt={`Project gallery ${index + 1}`}
                              className="h-24 w-full rounded-lg object-cover"
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="threeDImage"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Main Image {editingProject ? "(Upload to replace)" : ""} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="file"
                        id="threeDImage"
                        accept="image/*"
                        onChange={(e) =>
                          setMainImageFile(e.target.files?.[0] || null)
                        }
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-ribbon focus:border-transparent transition-colors"
                        required={!editingProject}
                      />
                      {(selectedMainPreviewUrl || existingMainPreviewUrl) && (
                        <img
                          src={selectedMainPreviewUrl || existingMainPreviewUrl}
                          alt="Main project"
                          className="mt-3 h-32 w-40 rounded-lg object-cover"
                        />
                      )}
                    </div>

                    <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2">
                      <input
                        id="isShowSlider"
                        type="checkbox"
                        checked={formData.isShowSlider}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            isShowSlider: e.target.checked,
                          })
                        }
                        className="h-4 w-4 rounded border-gray-300 text-blue-ribbon focus:ring-blue-ribbon"
                      />
                      <label
                        htmlFor="isShowSlider"
                        className="text-sm font-medium text-gray-700"
                      >
                        Show this project in home slider
                      </label>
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
                  form={editingProject ? "editForm" : "createForm"}
                  disabled={loading}
                  className="px-4 py-2 bg-blue-ribbon text-white rounded-lg hover:bg-blue-ribbon/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center font-medium shadow-sm"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : null}
                  {editingProject ? "Update Project" : "Create Project"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectManagement;
