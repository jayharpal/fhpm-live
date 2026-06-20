import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Briefcase, MapPin, Clock, ChevronDown, GraduationCap } from "lucide-react";
import { config } from "../config";
import SectionBadge from "../components/SectionBadge";
import { Helmet } from "react-helmet-async";

interface Career {
  id: number;
  position: string;
  jobDescription: string;
  email: string;
  category: string;
  location: string;
  qualification: string;
  minimumExperience: string;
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

const Careers = () => {
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  const fetchCareers = async (page: number) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${config.apiBaseUrl}/careers/list?page=${page}&perPage=10&pageName=career&sort=true`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch career listings");
      }

      const data: CareerResponse = await response.json();

      // If it's the first page, replace the careers array
      // If it's a subsequent page, append to the existing array
      setCareers((prev) => (page === 1 ? data.data : [...prev, ...data.data]));

      // Always update metadata as it might have changed
      setTotalPages(data.metadata.totalPages);
      setTotalRecords(data.metadata.totalRecords);
      setCurrentPage(data.metadata.currentPage);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchCareers(1);
  }, []);

  const loadMore = () => {
    if (currentPage < totalPages) {
      fetchCareers(currentPage + 1);
    }
  };

  const handleApply = (job: Career) => {
    const subject = `Application for ${job.position}`;
    const body = `Dear Hiring Manager,\n\nI am writing to express my interest in the ${job.position} position at Fountainhead Project Management.\n\n[Your message here]\n\nBest regards,\n[Your name]`;

    // Try to open Gmail first
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      job.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Try to open Outlook
    const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
      job.email
    )}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Create a temporary link element
    const link = document.createElement("a");

    // Try Gmail first, if it fails, try Outlook
    link.href = gmailUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    // Programmatically click the link
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Helmet>
        <title>
          Careers | Fountainhead Project Management Pvt. Ltd.
        </title>

        <meta
          name="description"
          content="Join Fountainhead Project Management and explore career opportunities in project management, engineering, planning, and construction consultancy."
        />

        <meta
          name="keywords"
          content="Project Management Jobs, Engineering Careers, Construction Jobs, Site Engineer Jobs, Project Coordinator Jobs"
        />

        <meta
          property="og:title"
          content="Careers | Fountainhead Project Management"
        />

        <meta
          property="og:description"
          content="Build your career with a leading project management consultancy."
        />

        <link
          rel="canonical"
          href="https://yourdomain.com/careers"
        />
      </Helmet>

      <div className="min-h-screen bg-white">

        {/* Hero Header */}
        <div className="mx-auto px-4 pb-8 pt-20 sm:px-6 md:px-8 md:pb-10 md:pt-24">
          <section className="mb-10 rounded-[16px] px-4 py-12 text-center sm:px-8 md:mb-12 md:rounded-[48px] md:px-12 md:py-16" style={{
            background:
              "linear-gradient(180deg, #dde9f0 1%, #eaf2f7 40%, #f5f9fc 70%, #ffffff 100%)",
          }}>
            <div className="mx-auto max-w-3xl">
              <div className="mb-4 flex justify-center">
                <SectionBadge label="CAREER OPPORTUNITIES" />
              </div>
              <h2 className="mx-auto text-balance text-[38px] sm:text-[64px] font-bold leading-[1.15] text-[#27323c] font-syne">
                Build Your <span className="text-[#6298B1]">Future</span><br /> With <span className="text-[#6298B1]">Us</span>
              </h2>
              <p className="mx-auto mt-4 text-[18px] text-[#666666] sm:text-[24px] font-semibold">
                Join our dynamic team and be part of creating exceptional spaces. We're
                looking for talented individuals who share our passion for
                excellence in project management.
              </p>
            </div>
          </section>
        </div>

        {/* Job Listings */}
        <div className="mx-auto px-4 pb-8 sm:px-6 md:px-8">
          <div className="space-y-5">
            {careers.map((job) => (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-[#dce9f0] bg-white p-5 shadow-[0_2px_12px_rgba(26,44,63,0.07)] sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">
                  <div className="flex-1">
                    {/* Category badge */}
                    {job.category && (
                      <span className="mb-2 inline-block rounded border border-[#c8dce8] bg-[#f5f9fc] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#3a7a9c]">
                        {job.category}
                      </span>
                    )}
                    <h2 className="font-oswald text-lg font-bold text-[#1e2d3a] sm:text-xl md:text-2xl">
                      {job.position}
                    </h2>

                    {/* Info chips */}
                    <div className="mt-3 flex flex-wrap gap-2 sm:gap-3">
                      <div className="flex items-center gap-1.5 rounded-lg border border-[#dce9f0] bg-[#f5f9fc] px-2.5 py-1.5 text-xs sm:text-sm text-[#5e6d7a]">
                        <MapPin className="h-4 w-4 text-[#0c557d] flex-shrink-0" />
                        <span className="truncate">{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg border border-[#dce9f0] bg-[#f5f9fc] px-2.5 py-1.5 text-xs sm:text-sm text-[#5e6d7a]">
                        <Clock className="h-4 w-4 text-[#0c557d] flex-shrink-0" />
                        <span className="truncate">{job.minimumExperience}</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg border border-[#dce9f0] bg-[#f5f9fc] px-2.5 py-1.5 text-xs sm:text-sm text-[#5e6d7a]">
                        <GraduationCap className="h-4 w-4 text-[#0c557d] flex-shrink-0" />
                        <span className="truncate">{job.qualification}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleApply(job)}
                    className="w-full sm:w-auto sm:shrink-0 inline-flex items-center justify-center gap-2 rounded-md border border-[#3e86ab] bg-white px-6 sm:px-7 py-2.5 text-sm font-semibold text-[#045b83] transition-colors hover:bg-[#f5f9fc]"
                  >
                    <Briefcase className="h-4 w-4" />
                    Apply Now
                  </button>
                </div>

                {/* Job Description */}
                <div className="mt-5 rounded-lg bg-[#f5f9fc] px-4 sm:px-5 py-4">
                  <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#3a7a9c]">Job Description</p>
                  <p className="text-sm leading-7 text-[#5e6d7a] whitespace-pre-line">
                    {job.jobDescription}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {error && (
            <div className="mt-6 text-center text-sm text-red-500">{error}</div>
          )}

          {loading && (
            <div className="flex justify-center mt-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0c557d]"></div>
            </div>
          )}

          {!loading && !error && currentPage < totalPages && (
            <div className="flex justify-center mt-8">
              <button
                onClick={loadMore}
                className="rounded-md border border-[#6a98b1] bg-white px-7 py-2 text-sm font-semibold text-[#4d7d97] transition-colors hover:bg-[#eef5f8] inline-flex items-center gap-2"
              >
                <span>Load More ({totalRecords - careers.length} remaining)</span>
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          )}

          {!loading && careers.length === totalRecords && totalRecords > 0 && (
            <div className="mt-8 text-center text-sm text-[#8a9fab]">
              All opportunities loaded
            </div>
          )}
        </div>
      </div>
    </>

  );
};

export default Careers;
