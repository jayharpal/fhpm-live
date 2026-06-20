import { Mail, Phone } from "lucide-react";
import { FormEvent, useState } from "react";
import TextField from "@mui/material/TextField";
import SectionBadge from "./SectionBadge";
import { config } from "../config";
import { toast } from "react-hot-toast";

interface ContactUsSectionProps {
    badgeLabel?: string;
    title?: string;
    helperTitle?: string;
    heading?: string;
    email?: string;
    phone?: string;
}

const ContactUsSection = ({
    badgeLabel = "Contact Us",
    title = "Get In Touch",
    helperTitle = "WE'RE HERE TO HELP YOU",
    heading = "Let's Bring Your Project To Life",
    email = "info@fhts.in",
    phone = "+91-93282 09598",
}: ContactUsSectionProps) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        contactNo: "",
        email: "",
        notes: "",
    });
 
    const handleChange = (field: "name" | "contactNo" | "email" | "notes", value: string) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const payload = {
            name: formData.name.trim(),
            contactNo: formData.contactNo.trim(),
            email: formData.email.trim(),
            notes: formData.notes.trim(),
        };

        if (payload.name.length < 2) {
            toast.error("Please enter a valid name");
            return;
        }

        if (payload.contactNo.length < 7) {
            toast.error("Please enter a valid contact number");
            return;
        }

        if (!payload.email) {
            toast.error("Please enter your email");
            return;
        }

        setIsSubmitting(true);
        fetch(`${config.apiBaseUrl}/contact-inquiries`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        })
            .then(async (response) => {
                if (!response.ok) {
                    const errorData = await response.json().catch(() => null);
                    throw new Error(errorData?.message || "Failed to submit inquiry");
                }

                toast.success("Inquiry sent successfully");
                setFormData({
                    name: "",
                    contactNo: "",
                    email: "",
                    notes: "",
                });
            })
            .catch((error: unknown) => {
                const message = error instanceof Error ? error.message : "Failed to submit inquiry";
                toast.error(message);
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

    return (
        <section className="px-4 py-14 sm:px-6 md:px-8 md:py-16">
            <div className="mx-auto w-full bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_70%,#E7EFF3_30%,#FFFFFF_100%)]">
                <div className="mb-4 text-center">
                    <SectionBadge label={badgeLabel} />
                </div>

                <h2 className="font-syne mb-10 text-center font-oswald text-4xl font-bold text-[#27323c] sm:text-[40px]">
                    {title}
                </h2>

                <div className="px-5 md:px-20 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
                    <div className="px-2 lg:px-4">
                        <p className="mb-4 text-[20px] font-semibold uppercase tracking-[0.06em] text-[#0c5d83]">
                            {helperTitle}
                        </p>
                        <h3 className="max-w-md font-syne text-[36px] font-bold leading-tight text-[#24313b] sm:text-[48px]">
                            {heading}
                        </h3>

                        <div className="mt-10 space-y-5 text-[#24313b]">
                            <div className="flex items-start gap-3">
                                <Mail className="mt-1 h-6 w-6 text-[#0c5d83]" />
                                <div>
                                    <p className="text-[14px] text-[#7f8b95]">Email</p>
                                    <p className="text-[18px] font-medium">{email}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone className="mt-1 h-6 w-6 text-[#0c5d83]" />
                                <div>
                                    <p className="text-[14px] text-[#7f8b95]">Phone Number</p>
                                    <p className="text-[18px] font-medium">{phone}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="rounded-lg border-[5px] border-[#6ea4c0] bg-white p-5 shadow-[0_18px_35px_rgba(24,53,75,0.16)] sm:p-6"
                    >
                        <div className="space-y-4">
                            <TextField
                                fullWidth
                                size="small"
                                label="Name"
                                variant="outlined"
                                value={formData.name}
                                onChange={(event) => handleChange("name", event.target.value)}
                                slotProps={{
                                    inputLabel: { shrink: true },
                                }}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "6px",
                                    },
                                }}
                            />

                            <TextField
                                fullWidth
                                size="small"
                                label="Contact No"
                                type="tel"
                                variant="outlined"
                                value={formData.contactNo}
                                onChange={(event) => handleChange("contactNo", event.target.value)}
                                slotProps={{
                                    inputLabel: { shrink: true },
                                }}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "6px",
                                    },
                                }}
                            />

                            <TextField
                                fullWidth
                                size="small"
                                label="Email"
                                type="email"
                                variant="outlined"
                                value={formData.email}
                                onChange={(event) => handleChange("email", event.target.value)}
                                slotProps={{
                                    inputLabel: { shrink: true },
                                }}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "6px",
                                    },
                                }}
                            />

                            <TextField
                                fullWidth
                                label="Notes"
                                multiline
                                minRows={4}
                                variant="outlined"
                                value={formData.notes}
                                onChange={(event) => handleChange("notes", event.target.value)}
                                slotProps={{
                                    inputLabel: { shrink: true },
                                }}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "6px",
                                    },
                                }}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-md border border-[#3a88ac] bg-white px-4 text-sm font-semibold text-[#07537a] transition-colors hover:bg-[#f3f9fc]"
                        >
                            {isSubmitting ? "Sending..." : "Send Inquiry"}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactUsSection;
