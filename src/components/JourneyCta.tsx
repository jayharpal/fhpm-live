import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { config } from "../config";

type DownloadFormData = {
  name: string;
  mobile: string;
  email: string;
};

type DownloadFormErrors = {
  name: string;
  mobile: string;
  email: string;
  submit: string;
};

const nameRegex = /^[A-Za-z][A-Za-z\s.'-]{1,49}$/;
const mobileRegex = /^\d{10}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const getFieldError = (field: keyof DownloadFormData, value: string) => {
  if (!value.trim()) {
    if (field === "name") return "Name is required";
    if (field === "mobile") return "Mobile number is required";
    return "Email is required";
  }

  if (field === "name" && !nameRegex.test(value.trim())) {
    return "Enter a valid name (min 2 letters)";
  }

  if (field === "mobile" && !mobileRegex.test(value.trim())) {
    return "Enter a valid 10-digit mobile number";
  }

  if (field === "email" && !emailRegex.test(value.trim())) {
    return "Enter a valid email address";
  }

  return "";
};

const JourneyCta = () => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<DownloadFormData>({
    name: "",
    mobile: "",
    email: "",
  });
  const [formErrors, setFormErrors] = useState<DownloadFormErrors>({
    name: "",
    mobile: "",
    email: "",
    submit: "",
  });

  useEffect(() => {
    fetch(`${config.apiBaseUrl}/company-profile`)
      .then((res) => res.json())
      .then((data) => setPdfUrl(data.url ?? null))
      .catch(() => setPdfUrl(null));
  }, []);

  const handleDownload = () => {
    if (!pdfUrl) return;
    const link = document.createElement("a");
    link.href = `${config.apiBaseUrl}${pdfUrl}`;
    link.download = "Fountainhead-Company-Profile.pdf";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openModal = () => {
    if (!pdfUrl) return;

    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ name: "", mobile: "", email: "" });
    setFormErrors({ name: "", mobile: "", email: "", submit: "" });
  };

  const handleFieldChange = (field: keyof DownloadFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setFormErrors((prev) => ({
      ...prev,
      [field]: getFieldError(field, value),
      submit: "",
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = {
      name: formData.name.trim(),
      mobile: formData.mobile.trim(),
      email: formData.email.trim(),
    };

    const nextErrors: DownloadFormErrors = {
      name: getFieldError("name", payload.name),
      mobile: getFieldError("mobile", payload.mobile),
      email: getFieldError("email", payload.email),
      submit: "",
    };

    setFormErrors(nextErrors);

    if (nextErrors.name || nextErrors.mobile || nextErrors.email) {
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch(`${config.apiBaseUrl}/company-profile/download-requests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.message || "Failed to save details");
      }

      closeModal();
      handleDownload();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to save details";
      setFormErrors((prev) => ({ ...prev, submit: message }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="bg-white px-4 py-8 sm:px-6 sm:py-10 md:px-8">
        <div className="mx-auto w-full rounded-none bg-[#6298B1] px-6 py-6 sm:px-10 sm:py-7 md:px-14">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <h2 className="text-2xl font-semibold leading-tight text-white sm:text-[32px]">
              "Want to know more about our journey and capabilities?"
            </h2>

            <button
              type="button"
              onClick={openModal}
              disabled={!pdfUrl}
              className="inline-flex shrink-0 items-center gap-3 rounded-lg border border-[#004F73] bg-white px-6 py-3 text-sm font-bold text-[#004F73] shadow-sm transition-colors duration-200 hover:bg-[#f5f9fc] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Download Company Profile
              <ArrowRight className="h-4 w-4 text-[#6298B1]" />
            </button>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-[0_24px_90px_rgba(15,23,42,0.28)]">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                {/* <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0a4f6f]">
                  Download Request
                </p> */}
                <h3 className="mt-2 text-2xl font-semibold text-slate-900">
                  Enter your details to download the company profile
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-full border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="journey-name">
                  Name
                </label>
                <input
                  id="journey-name"
                  type="text"
                  value={formData.name}
                  onChange={(event) => handleFieldChange("name", event.target.value)}
                  className={`w-full rounded-xl border px-4 py-3 text-slate-900 outline-none transition-colors focus:ring-2 ${
                    formErrors.name
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : "border-slate-300 focus:border-[#0a4f6f] focus:ring-[#0a4f6f]/15"
                  }`}
                  placeholder="Your full name"
                />
                {formErrors.name && <p className="mt-1 text-xs text-red-600">{formErrors.name}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="journey-mobile">
                  Mobile
                </label>
                <input
                  id="journey-mobile"
                  type="tel"
                  value={formData.mobile}
                  onChange={(event) => handleFieldChange("mobile", event.target.value)}
                  className={`w-full rounded-xl border px-4 py-3 text-slate-900 outline-none transition-colors focus:ring-2 ${
                    formErrors.mobile
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : "border-slate-300 focus:border-[#0a4f6f] focus:ring-[#0a4f6f]/15"
                  }`}
                  placeholder="Your mobile number"
                />
                {formErrors.mobile && <p className="mt-1 text-xs text-red-600">{formErrors.mobile}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor="journey-email">
                  Email
                </label>
                <input
                  id="journey-email"
                  type="email"
                  value={formData.email}
                  onChange={(event) => handleFieldChange("email", event.target.value)}
                  className={`w-full rounded-xl border px-4 py-3 text-slate-900 outline-none transition-colors focus:ring-2 ${
                    formErrors.email
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : "border-slate-300 focus:border-[#0a4f6f] focus:ring-[#0a4f6f]/15"
                  }`}
                  placeholder="Your email address"
                />
                {formErrors.email && <p className="mt-1 text-xs text-red-600">{formErrors.email}</p>}
              </div>

              {formErrors.submit && <p className="text-sm text-red-600">{formErrors.submit}</p>}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex flex-1 items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-[#0a4f6f] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#083f58] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Saving..." : "Save & Download"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default JourneyCta;