import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
// import adminIcon from "../assets/admin.png";
import FHPMLogo from "../assets/FHPMLOGO1.webp";

const openEmail = () => {
  const subject = encodeURIComponent("Inquiry from Website");
  const body = encodeURIComponent(
    "Dear Fountainhead Team \n\n\n[Your message here] \n\nBest regards,\n[Your Name]"
  );
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=info@fhts.in&su=${subject}&body=${body}`;
  window.open(gmailUrl, "_blank", "noopener,noreferrer");
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <section className="px-4 py-6 sm:px-6 md:px-8 sm:py-8 md:py-8 mt-3 md:mt-24">
      <footer
        className="text-[#263238] rounded-[48px] font-poppins font-[400] py-12"
        style={{
          background:
            "linear-gradient(360deg, #dde9f0 1%, #eaf2f7 40%, #f5f9fc 70%, #ffffff 100%)",
        }}
      >
        <div className="container mx-auto px-6 md:px-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[2fr_1fr_1.6fr]">

            {/* Column 1 — Logo + description + social */}
            <div className="space-y-5 max-w-sm">
              <Link to="/" className="inline-block">
                <img
                  src={FHPMLogo}
                  alt="Fountainhead Project Management"
                  className="h-10 w-auto"
                />
              </Link>

              <p className="text-sm font-[400] uppercase tracking-widest text-[#263238]">
                BUILDING SUCCESS STORIES WITH PERFECT BEGINNING, MIDDLE AND THE END.
              </p>
              <p className="text-sm leading-relaxed font-[400] text-[#263238]">
                You have a choice when considering a project management service,
                but we enjoy an edge over the rest. As a professional PMC, we do
                everything to not become a cost to the project but an intelligent
                investment.
              </p>

              {/* Social icons */}
              <div className="flex items-center gap-3 pt-1">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#a5bfcc] bg-white/70 text-[#263238] transition-colors hover:bg-[#2a4f6a] hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#a5bfcc] bg-white/70 text-[#263238] transition-colors hover:bg-[#2a4f6a] hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                {/* Google */}
                <a
                  href="https://www.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#a5bfcc] bg-white/70 text-[#2a4f6a] transition-colors hover:bg-[#2a4f6a] hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21.35 11.1H12.18V13.83H18.69C18.36 17.64 15.19 19.27 12.19 19.27C8.36003 19.27 5.00003 16.25 5.00003 12C5.00003 7.9 8.20003 4.73 12.2 4.73C15.29 4.73 17.1 6.7 17.1 6.7L19 4.72C19 4.72 16.56 2 12.1 2C6.42003 2 2.03003 6.8 2.03003 12C2.03003 17.05 6.16003 22 12.25 22C17.6 22 21.5 18.33 21.5 12.91C21.5 11.76 21.35 11.1 21.35 11.1Z" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#a5bfcc] bg-white/70 text-[#2a4f6a] transition-colors hover:bg-[#2a4f6a] hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2 — Company links */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-bold text-[#263238]">Company</h3>
              <ul className="space-y-2 text-base">
                {[
                  { to: "/", label: "Home" },
                  { to: "/about", label: "About US" },
                  { to: "/projects", label: "Projects" },
                  { to: "/", label: "Testimonials" },
                  { to: "/careers", label: "Career" },
                  { to: "/services", label: "Services" },
                ].map(({ to, label }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-base font-[400] text-[#263238] transition-colors hover:text-[#0c5d83]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 — Get in Touch */}
            <div className="space-y-4 max-w-sm">
              <h3 className="text-[20px] font-bold text-[#263238]">Get in Touch</h3>

              <button
                type="button"
                onClick={openEmail}
                className="flex items-center gap-2 text-base font-[400] text-[#263238] hover:text-[#0c5d83] transition-colors"
                aria-label="Send email"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#263238]" />
                info@fhts.in
              </button>

              <p className="flex items-center gap-2 text-base font-[400] text-[#263238]">
                <Phone className="h-4 w-4 shrink-0 text-[#263238]" />
                +91 93282 09598
              </p>

              <a
                href="https://maps.app.goo.gl/EkymHi7vazBgMrHw6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-base font-[400] text-[#263238] hover:text-[#0c5d83] transition-colors"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#263238]" />
                301, Shivalik 8, Nr Gopal Chowk, Off. Sadhuvasvani Road, Rajkot (Gujarat) 360 005
              </a>

              <a
                href="https://maps.app.goo.gl/f85BWwPbtfkabzKy6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-base font-[400] text-[#263238] hover:text-[#0c5d83] transition-colors"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#263238]" />
                Sankalp Square, A 1601, Sindhu Bhavan Marg, near Taj Hotel, opp. Shoot Game, PRL Colony, Bopal, Ahmedabad, Gujarat 380058
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-10 border-t border-[#b5cdd9] pt-6 text-center text-[13px] uppercase tracking-widest text-[#6298B1]">
            <p className="flex items-center justify-center gap-2 flex-wrap">
              COPYRIGHT &copy; {currentYear} FOUNTAINHEAD PROJECT MANAGEMENT. ALL RIGHTS RESERVED.
              {/* <Link
                to="/admin/login"
                onClick={() => window.scrollTo(0, 0)}
                aria-label="Admin"
                className="opacity-40 hover:opacity-80 transition-opacity"
              >
                <img src={adminIcon} alt="Admin" className="h-3 w-3" />
              </Link> */}
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Footer;
