import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { config } from "../../config";
import { authenticatedFetch } from "../../utils/auth";

interface ContactInquiry {
  id: number;
  name: string;
  contactNo: string;
  email: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface ContactInquiryResponse {
  data: ContactInquiry[];
  metadata: {
    currentPage: number;
    perPage: number;
    totalPages: number;
    totalRecords: number;
  };
}

const ContactInquiryManagement = () => {
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  const fetchInquiries = async (page: number = 1) => {
    try {
      setLoading(true);

      const response = await authenticatedFetch(
        `${config.apiBaseUrl}/contact-inquiries/list?page=${page}&perPage=50`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch inquiries");
      }

      const data: ContactInquiryResponse = await response.json();
      if (page === 1) {
        setInquiries(data.data);
      } else {
        setInquiries((prev) => [...prev, ...data.data]);
      }
      setTotalRecords(data.metadata.totalRecords);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleShowMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    fetchInquiries(nextPage);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this inquiry?")) return;

    try {
      setLoading(true);
      const response = await authenticatedFetch(`${config.apiBaseUrl}/contact-inquiries/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete inquiry");
      }

      await fetchInquiries();
      toast.success("Inquiry deleted successfully");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An error occurred";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-12">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-8 flex items-center justify-between">
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="flex items-center text-shuttle-gray hover:text-green-vogue"
            >
              <ArrowLeft className="mr-2 h-5 w-5" />
              Back to Dashboard
            </button>
            <h1 className="font-oswald text-3xl font-bold text-green-vogue">
              Contact Inquiries
            </h1>
          </div>

          <div className="rounded-xl bg-white shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-shuttle-gray uppercase tracking-wider">Name</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-shuttle-gray uppercase tracking-wider">Contact</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-shuttle-gray uppercase tracking-wider">Email</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-shuttle-gray uppercase tracking-wider">Notes</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-shuttle-gray uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-shuttle-gray uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {inquiries.map((inquiry) => (
                    <tr key={inquiry.id} className="hover:bg-gray-50">
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{inquiry.name}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{inquiry.contactNo}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{inquiry.email}</td>
                      <td className="max-w-xs px-6 py-4 text-sm text-gray-900">{inquiry.notes || "-"}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">
                        {new Date(inquiry.createdAt).toLocaleDateString()}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">
                        <button
                          onClick={() => handleDelete(inquiry.id)}
                          className="rounded p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {!loading && inquiries.length < totalRecords && (
            <div className="mt-8 flex justify-center">
              <button
                onClick={handleShowMore}
                className="rounded-lg bg-blue-ribbon px-6 py-2 text-white hover:bg-blue-ribbon/90"
              >
                Show More ({totalRecords - inquiries.length} remaining)
              </button>
            </div>
          )}

          {loading && (
            <div className="mt-8 flex justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-green-vogue"></div>
            </div>
          )}

          {!loading && inquiries.length === 0 && (
            <div className="mt-8 text-center text-shuttle-gray">No inquiries found</div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ContactInquiryManagement;
