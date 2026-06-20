import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Monitor, X } from "lucide-react";
import logo from "../assets/FHPMLOGO1.webp";
import ImageWithFallbackText from "./ImageWithFallbackText";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About US", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Career", path: "/careers" },
    { name: "Testimonial", path: "/testimonial" },
    // { name: "Contact Us", path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path.startsWith("/#")) {
      return location.pathname === "/" && location.hash === path.replace("/", "");
    }

    return location.pathname === path;
  };

  const renderNavItem = (link: { name: string; path: string }, mobile = false) => {
    const baseClass = mobile
      ? "block rounded-md px-3 py-2 text-center text-sm font-medium"
      : "relative py-1 text-[13px] font-semibold tracking-wide transition-colors";

    const activeClass = mobile
      ? "bg-[#e8f4fb] text-[#0d6c94]"
      : "text-[#0d6c94] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:bg-[#0d6c94] font-[700]";

    const inactiveClass = mobile
      ? "text-[#1f2937] hover:bg-gray-100"
      : "text-[#1f2937] hover:text-[#0d6c94]";

    if (link.path.startsWith("/#")) {
      return (
        <a
          key={link.path}
          href={link.path}
          className={`${baseClass} ${isActive(link.path) ? activeClass : inactiveClass}`}
          onClick={() => setIsMenuOpen(false)}
        >
          {link.name}
        </a>
      );
    }

    return (
      <Link
        key={link.path}
        to={link.path}
        className={`${baseClass} ${isActive(link.path) ? activeClass : inactiveClass}`}
        onClick={() => setIsMenuOpen(false)}
      >
        {link.name}
      </Link>
    );
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/30 bg-white/70 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-md"
          : "bg-white"
      }`}
    >
      <div className="mx-auto flex h-[75px] md:h-[84px] w-full max-w-[1440px] items-center justify-between px-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="overflow-hidden rounded-sm p-1">
            <ImageWithFallbackText
              src={logo}
              alt="Fountainhead Project Management Logo"
              className="h-10 w-full object-contain"
              fallbackText="Image not available"
            />
          </div>
          {/* <div className="hidden leading-tight text-[#111827] sm:block">
            <p className="text-[22px] font-semibold tracking-tight">FOUNTAINHEAD</p>
            <p className="text-[10px] font-semibold tracking-[1.8px] text-[#374151]">
              PROJECT MANAGEMENT
            </p>
          </div> */}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">{navLinks.map((link) => renderNavItem(link))}</nav>

        <div className="hidden items-center lg:flex">
          <a
            // href="https://www.fhpm.in/login"
            // target="_blank"
            rel="noreferrer"
            className="group relative inline-flex items-center justify-center rounded-xl border-[1px] border-[#6a9db8] bg-white p-[4px] "
          >
            {/* Inner Button */}
            <span className="flex items-center gap-3 rounded-[8px] bg-[#6a9db8] px-4 py-2 text-white text-[16px] font-semibold group-hover:bg-[#5a8da8] shadow-[0_8px_20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,0,0,0.3)]">
              <Monitor size={18} strokeWidth={2} />
              ERP
            </span>
          </a>
        </div>

        {isMenuOpen && (
          <div className="absolute left-0 right-0 top-[74px] border-b border-[#e5e7eb] bg-white px-4 py-4 shadow-lg lg:hidden">

            <nav className="space-y-1">
              {navLinks.map((link) => renderNavItem(link, true))}
            </nav>

            {/* ERP Button */}
            <div className="mt-4 flex justify-center">
              <a
                href="https://www.fhpm.in/login"
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="group relative inline-flex w-full items-center justify-center rounded-md border-[1px] border-green-700 bg-white p-[4px] "
              >
                <span className="flex w-full items-center justify-center gap-3 rounded-md bg-[#6a9db8] px-6 py-3 text-[16px] font-semibold text-white group-active:bg-[#5a8da8] shadow-[0_8px_20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:shadow-[0_10px_25px_rgba(0,0,0,0.3)]">
                  <Monitor size={22} strokeWidth={2} />
                  ERP
                </span>
              </a>
            </div>
          </div>
        )}

        <button
          className="rounded-md p-2 text-[#1f2937] transition-colors hover:bg-gray-100 lg:hidden"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
};
 
export default Header;
