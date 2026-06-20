import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogOut, Upload, Trash2, FileText, CheckCircle, AlertCircle, Download } from "lucide-react";
import { config } from "../../config";
import { authenticatedFetch } from "../../utils/auth";

interface CompanyProfileDownloadRequest {
  id: number;
  name: string;
  mobile: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

interface CompanyProfileDownloadRequestResponse {
  data: CompanyProfileDownloadRequest[];
  metadata: {
    currentPage: number;
    perPage: number;
    totalPages: number;
    totalRecords: number;
  };
}

const CompanyProfileManagement = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [downloadRequests, setDownloadRequests] = useState<CompanyProfileDownloadRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [requestsLoading, setRequestsLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deletingRequestId, setDeletingRequestId] = useState<number | null>(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const token = localStorage.getItem("token");

  const fetchCurrent = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${config.apiBaseUrl}/company-profile`);
      const data = await res.json();
      setCurrentUrl(data.url ?? null);
    } catch {
      setErrorMsg("Failed to load current PDF.");
    } finally {
      setLoading(false);
    }
  };

  const fetchDownloadRequests = async () => {
    try {
      setRequestsLoading(true);
      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/company-profile/download-requests/list?page=1&perPage=100`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to load download requests");
      }

      const data: CompanyProfileDownloadRequestResponse = await response.json();
      setDownloadRequests(data.data);
    } catch {
      showError("Failed to load download requests.");
    } finally {
      setRequestsLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }
    fetchCurrent();
    fetchDownloadRequests();
  }, []);

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setErrorMsg("");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const showError = (msg: string) => {
    setErrorMsg(msg);
    setSuccessMsg("");
    setTimeout(() => setErrorMsg(""), 4000);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      showError("Only PDF files are allowed.");
      return;
    }

    const formData = new FormData();
    formData.append("pdf", file);

    try {
      setUploading(true);
      const res = await fetch(`${config.apiBaseUrl}/company-profile/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message ?? "Upload failed");
      }

      const data = await res.json();
      setCurrentUrl(data.url);
      showSuccess("PDF uploaded successfully!");
    } catch (err) {
      showError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      // reset so same file can be re-uploaded
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to remove the current company profile PDF?")) return;

    try {
      setDeleting(true);
      const res = await fetch(`${config.apiBaseUrl}/company-profile`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Delete failed");
      setCurrentUrl(null);
      showSuccess("PDF removed.");
    } catch {
      showError("Failed to delete PDF.");
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteRequest = async (id: number) => {
    if (!confirm("Are you sure you want to delete this download request?")) return;

    try {
      setDeletingRequestId(id);
      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/company-profile/download-requests/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to delete download request");
      }

      setDownloadRequests((prev) => prev.filter((request) => request.id !== id));
      showSuccess("Download request removed.");
    } catch (err) {
      showError(err instanceof Error ? err.message : "Failed to delete download request.");
    } finally {
      setDeletingRequestId(null);
    }
  };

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
          className="max-w-2xl mx-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="text-sm text-[#0c557d] hover:underline"
            >
              ← Back to Dashboard
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </button>
          </div>

          <h1 className="font-oswald text-3xl font-bold text-green-vogue mb-2">
            Company Profile PDF
          </h1>
          <p className="text-shuttle-gray mb-8">
            Upload the company profile PDF that visitors can download from the website. Only one PDF can be active at a time — uploading a new one replaces the existing file.
          </p>

          {/* Feedback messages */}
          {successMsg && (
            <div className="mb-6 flex items-center gap-2 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
              <CheckCircle className="h-4 w-4 shrink-0" />
              {successMsg}
            </div>
          )}
          {errorMsg && (
            <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {errorMsg}
            </div>
          )}

          {/* Current PDF status */}
          <div className="rounded-xl border border-[#dce9f0] bg-white p-6 shadow-sm mb-6">
            <h2 className="font-semibold text-[#1e2d3a] mb-4">Current PDF</h2>

            {loading ? (
              <div className="flex items-center gap-2 text-sm text-[#8a9fab]">
                <div className="h-4 w-4 animate-spin rounded-full border-b-2 border-[#0c557d]" />
                Loading…
              </div>
            ) : currentUrl ? (
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e7f0f6] text-[#0c557d]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#1e2d3a]">
                      company-profile.pdf
                    </p>
                    <a
                      href={`${config.apiBaseUrl}${currentUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#0c557d] hover:underline"
                    >
                      Preview PDF ↗
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="inline-flex shrink-0 items-center gap-2 rounded-md border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {deleting ? "Removing…" : "Remove"}
                </button>
              </div>
            ) : (
              <p className="text-sm text-[#8a9fab]">No PDF uploaded yet.</p>
            )}
          </div>

          {/* Upload area */}
          <div className="rounded-xl border-2 border-dashed border-[#c8dce8] bg-[#f5f9fc] p-8 text-center">
            <Upload className="mx-auto mb-3 h-8 w-8 text-[#6298b1]" />
            <p className="mb-1 text-sm font-semibold text-[#1e2d3a]">
              {currentUrl ? "Replace PDF" : "Upload PDF"}
            </p>
            <p className="mb-4 text-xs text-[#8a9fab]">PDF only · max 50 MB</p>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={handleUpload}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-md bg-[#0c557d] px-5 py-2 text-sm font-semibold text-white hover:bg-[#094a6e] disabled:opacity-50"
            >
              {uploading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-b-2 border-white" />
                  Uploading…
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4" />
                  {currentUrl ? "Upload New PDF" : "Upload PDF"}
                </>
              )}
            </button>
          </div>

          <div className="mt-8 rounded-xl border border-[#dce9f0] bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-[#1e2d3a]">Download Requests</h2>
                <p className="text-sm text-[#8a9fab]">
                  Visitors who submitted their details before downloading the company profile.
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e7f0f6] text-[#0c557d]">
                <Download className="h-5 w-5" />
              </div>
            </div>

            {requestsLoading ? (
              <div className="flex items-center gap-2 text-sm text-[#8a9fab]">
                <div className="h-4 w-4 animate-spin rounded-full border-b-2 border-[#0c557d]" />
                Loading…
              </div>
            ) : downloadRequests.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-shuttle-gray">
                        Name
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-shuttle-gray">
                        Mobile
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-shuttle-gray">
                        Email
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-shuttle-gray">
                        Date
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-shuttle-gray">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {downloadRequests.map((request) => (
                      <tr key={request.id} className="hover:bg-gray-50">
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{request.name}</td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{request.mobile}</td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{request.email}</td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">
                          {new Date(request.createdAt).toLocaleDateString()}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">
                          <button
                            onClick={() => handleDeleteRequest(request.id)}
                            disabled={deletingRequestId === request.id}
                            className="rounded p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-[#8a9fab]">No download requests found.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CompanyProfileManagement;
