import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Clock,
  ArrowRight,
  ArrowUpRight,
  FileSearch,
  Settings,
  HardHat,
  FileOutput,
} from "lucide-react";
import { motion } from "framer-motion";
import { projectTypes } from "../utils/constants";
import { config } from "../config";
import Sacmi from "../assets/Sacmi I industrial.webp";
import Adelphi from "../assets/Adelphi I Commercial.webp";
import TheFernDwarka from "../assets/The Fern Dwarka I Hospitality.webp";
import LemonTree from "../assets/Lemon Tree I Hospitality.webp";
import Seren from "../assets/Seren I Residential.webp";
import whoWeAre from "../assets/whoWeAre.webp";
import { getImageUrl } from "../utils/imageUtils";
import ImageWithFallbackText from "../components/ImageWithFallbackText";
import JourneyCta from "../components/JourneyCta";
import TestimonialSection from "../components/TestimonialSection";
import ContactUsSection from "../components/ContactUsSection";
import TrustedBySlider, {
} from "../components/TrustedBySlider";
import CompletedProjectsSection from "../components/CompletedProjectsSection";
import SectionBadge from "../components/SectionBadge";
import { Helmet } from "react-helmet-async";

// Logo imports


interface Project {
  id: number;
  name: string;
  description: string;
  type: string;
  location: string;
  client: string;
  architect: string;
  details: string;
  imageUrls: string[];
  createdAt: string;
  updatedAt: string;
  threeDImage?: string;
  isShowSlider?: boolean;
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

interface SynchronizedCountUpProps {
  end: number;
  duration?: number;
  suffix?: string;
}

const SynchronizedCountUp: React.FC<SynchronizedCountUpProps> = ({
  end,
  duration = 2,
  suffix = "",
}) => {
  const [value, setValue] = useState<number>(0);

  useEffect(() => {
    let start = 0;
    const startTime = Date.now();
    let frameId: number;

    const step = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / (duration * 1000), 1);
      const current = Math.round(start + (end - start) * progress);
      setValue(current);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      } else {
        setValue(end);
      }
    };
    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [end, duration]);

  return (
    <span>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
};

const Home = () => {
  const projectCategories = [
    "All",
    "Hospitality",
    "Residential",
    "Commercial",
    "Industrial",
    "Institutional",
    "Special Building",
  ];

  const services = [
    {
      icon: <Building2 className="h-8 w-8" />,
      title: "Pre-Construction",
      description:
        "Schedule your appointments quickly with our simple and efficient booking system.",
    },
    {
      icon: <HardHat className="h-8 w-8" />,
      title: "Project Execution",
      description:
        "Receive tailored care plans designed to meet your unique health needs and goals.",
    },
    {
      icon: <FileSearch className="h-8 w-8" />,
      title: "Quality Assurance",
      description:
        "Access expert medical advice anytime through secure and reliable virtual visits.",
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Resource Management",
      description:
        "Experience modern healthcare with innovative tools and state-of-the-art equipment.",
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Time Management",
      description:
        "Stay organized with secure, easy access to your medical records whenever needed.",
    },
    {
      icon: <FileOutput className="h-8 w-8" />,
      title: "Project Handover",
      description:
        "Connect with top specialists and facilities to ensure complete healthcare coverage.",
    },
  ];

  const [projects, setProjects] = useState<Record<string, Project[]>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [, setError] = useState<Record<string, string>>({});
  const [selectedCategory, setSelectedCategory] = useState("All");

  const buildImageUrl = (url: string) => {
    if (!url) return "";
    const resolvedUrl = getImageUrl(url);
    if (resolvedUrl.startsWith("http://") || resolvedUrl.startsWith("https://")) {
      return resolvedUrl;
    }
    return `${config.apiBaseUrl}${resolvedUrl.startsWith("/") ? "" : "/"}${resolvedUrl}`;
  };

  const fallbackSlides = [
    {
      image: Adelphi,
      title: "Adelphi",
      category: "Commercial",
    },
    {
      image: Sacmi,
      title: "Sacmi",
      category: "Industrial",
    },
    {
      image: TheFernDwarka,
      title: "The Fern Dwarka",
      category: "Hospitality",
    },
    {
      image: LemonTree,
      title: "Lemon Tree",
      category: "Hospitality",
    },
    {
      image: Seren,
      title: "Seren",
      category: "Residential",
    },
  ];

  const sliderProjects = projectTypes
    .flatMap((type) => projects[type] || [])
    .filter((project) => project.isShowSlider);

  console.log("Slider Projects:", sliderProjects);

  const slides = sliderProjects.length
    ? sliderProjects.map((project) => ({
      image: buildImageUrl(project.threeDImage || project.imageUrls?.[0] || ""),
      title: project.name?.trim() || project.client?.trim() || `Project ${project.id}`,
      category: project.type,
      linkTo: `/projects/${project.id}`,
    }))
    : fallbackSlides.map((slide) => ({
      ...slide,
      linkTo: "/projects",
    }));

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    // Fetch projects for each type
    projectTypes.forEach((type) => {
      fetchProjects(type);
    });

    const handleScroll = () => {
      const parallax = document.getElementById("parallax");
      if (parallax) {
        const offset = window.pageYOffset;
        parallax.style.backgroundPositionY = `${offset * 0.5}px`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, []);

  const fetchProjects = async (type: string) => {
    try {
      setLoading((prev) => ({ ...prev, [type]: true }));
      setError((prev) => ({ ...prev, [type]: "" }));

      const response = await fetch(
        `${config.apiBaseUrl
        }/projects/list?page=1&perPage=10&type=${encodeURIComponent(type)}`
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch ${type} projects`);
      }

      const data: ProjectResponse = await response.json();
      setProjects((prev) => ({ ...prev, [type]: data.data }));
    } catch (err) {
      setError((prev) => ({
        ...prev,
        [type]: err instanceof Error ? err.message : "An error occurred",
      }));
    } finally {
      setLoading((prev) => ({ ...prev, [type]: false }));
    }
  };

  // const completedProjects = projectTypes
  //   .flatMap((type) =>
  //     (projects[type] || []).map((project) => {
  //       const mainImage = project.threeDImage || project.imageUrls?.[0] || "";
  //       return {
  //         id: project.id,
  //         stage: type,
  //         location: project.location || "Location",
  //         imageSrc: buildImageUrl(mainImage),
  //         linkTo: `/projects/${project.id}`,
  //       };
  //     })
  //   )
  //   .slice(0, 8);

  const allPortfolioProjects = projectTypes
    .flatMap((type) => projects[type] || []);

  const filteredPortfolioProjects = allPortfolioProjects.filter((project) =>
    selectedCategory === "All" ? true : project.type === selectedCategory
  );

  const portfolioProjects = filteredPortfolioProjects.slice(0, 9);

  const isProjectsLoading = Object.values(loading).some(Boolean);

  const stats = [
    { number: "13", suffix: " +", label: "Years of Excellence" },
    { number: "80", suffix: "L +", label: "Sq.Ft. Delivered" },
    { number: "50", suffix: " +", label: "Landmark Projects" },
    { number: "2000", suffix: "+", label: "Satisfied Clients" },
  ];

  return (
    <>
      <Helmet>
        <title>
          Fountainhead Project Management Pvt. Ltd. | Project Management Consultancy
        </title>

        <meta
          name="description"
          content="Fountainhead Project Management Pvt. Ltd. provides professional project management, construction management, planning, monitoring, coordination, and execution services across hospitality, commercial, and infrastructure projects."
        />

        <meta
          name="keywords"
          content="Project Management Consultancy, Construction Project Management, Project Planning, Project Monitoring, Project Execution, Hospitality Projects, Infrastructure Projects, Fountainhead Project Management"
        />

        <meta
          property="og:title"
          content="Fountainhead Project Management Pvt. Ltd."
        />

        <meta
          property="og:description"
          content="Professional project management solutions for successful project delivery."
        />

        <link
          rel="canonical"
          href="https://yourdomain.com/"
        />
      </Helmet>
      <div className="min-h-screen font-nunito">
        {/* Hero Section with Slideshow */}
        <section className="relative flex justify-center items-center pb-8 pt-24 md:pb-10 md:pt-24">
          <div className="w-[100%]">
            <div className="relative aspect-[16/10] overflow-hidden md:aspect-[16/9]">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? "opacity-100" : "opacity-0"
                    }`}
                >
                  <Link to={slide.linkTo} className="block h-full w-full">
                    <ImageWithFallbackText
                      src={slide.image}
                      alt={`${slide.title} - ${slide.category}`}
                      className="w-full h-full object-cover"
                      fallbackText="Image not available"
                    />
                  </Link>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
                </div>
              ))}

              <div className="absolute inset-x-0 bottom-5 flex justify-center px-4 sm:bottom-6">
                <div className="inline-flex items-center gap-3 rounded-2xl border border-white/30 bg-[#232c34]/88 px-4 py-3 text-white shadow-[0_16px_32px_rgba(0,0,0,0.28)] backdrop-blur-sm sm:px-5">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold sm:text-base">
                      {slides[currentSlide]?.title}
                    </h3>
                    {/* <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/70 sm:text-xs">
                    {slides[currentSlide]?.category}
                  </p> */}
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#9fd7f2] bg-[#5f99b9] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22)] sm:h-9 sm:w-9">
                    <ArrowUpRight className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`rounded-full transition-all duration-300 ${index === currentSlide
                    ? "h-2.5 w-14 bg-[#79aeca]"
                    : "h-2.5 w-2.5 bg-[#d9dde2]"
                    }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}

        <section className="bg-white px-4 py-10 sm:px-6 sm:py-16 md:py-20 md:px-8">
          <div className="mx-auto w-full rounded-[16px] md:rounded-[48px] bg-[linear-gradient(180deg,#E7EFF3_0%,#E7EFF3_35%,#FFFFFF_100%)] p-4 sm:p-16 md:p-20">

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-[#cfd6db] bg-white px-2.5 py-4 text-center shadow-[0_2px_8px_rgba(0,0,0,0.08)] sm:px-4 sm:py-5"
                >
                  <div className="mb-1 text-[26px] font-extrabold text-[#0c557d] sm:text-[48px] font-syne">
                    <SynchronizedCountUp
                      end={parseInt(stat.number, 10)}
                      duration={1.8}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div className="text-[15px] font-medium leading-snug text-[#3e4a55] sm:text-[20px]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="bg-white px-4 py-12 sm:py-16">
          <div className="max-w-[90%] mx-auto flex flex-col items-center text-center">

            {/* Small Badge */}
            <div className="mb-4 flex justify-center">
              <SectionBadge label="WHO WE ARE ?" />
            </div>

            {/* Heading */}
            <h2 className="font-syne text-[30px] md:text-[40px] font-bold text-gray-900 mb-6 sm:mb-8 leading-snug font-oswald">
              Beyond{" "}
              <span className="text-[#77ACC1]">Blueprints</span>{" "}
              We Build{" "}
              <span className="text-[#77ACC1]">Reality</span>
            </h2>

            {/* Building Image */}
            <div className="w-full mb-8 sm:mb-10">
              <img
                src={whoWeAre}
                alt="Construction Building"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Body Text */}
            <div className="text-base text-gray-700 text-left space-y-3 sm:space-y-4 mb-8 sm:text-xl">
              <p>
                <span className="font-bold text-[#004F73]">FOUNTAINHEAD</span> is a
                professionally managed Project Management Company offering the complete
                spectrum of services for construction industry. We synthesize high
                caliber expertise of various disciplines that is required for medium to
                large to mega-scale projects and combine it with our indigenous approach
                to meet our client's requirement.
              </p>
              <p>
                With over{" "}
                <span className="font-bold text-[#004F73]">15 years of experience</span>,
                we have established ourselves as a trusted name in the industry. We act
                as a virtual buffer for any volatility while remaining a vital ingredient
                that saves time, money and energy for a project.
              </p>
              <p>
                Our team of experts brings together decades of experience in construction
                management, ensuring that every project is completed with precision,
                efficiency, and excellence.
              </p>
            </div>

            {/* Button */}
            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md border border-[#004F73] px-4 py-2 text-sm font-bold text-[#004F73]"
              >
                Explore All Services →
              </Link>
            </div>

          </div>
        </section>

        {/* Services Section */}
        <section className="px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20">
          <div className="mx-auto w-full">
            <div className="text-center">
              {/* <div className="mb-4 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-md border border-[#d1dde4] bg-[#f7fafc] px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#045b83]">
                <span className="inline-block h-2.5 w-2.5 rounded-full border border-[#045b83]" />
                Why Choose Us
              </span>
            </div> */}

              <div className="mb-4 sm:mb-6 flex justify-center">
                <SectionBadge
                  label={'WHY CHOOSE US'}
                />
              </div>

              <h2 className="font-syne text-[30px] font-bold leading-tight text-[#27323c] sm:text-[40px]">
                Our Core Expertise
              </h2>
            </div>

            <div className="bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)] p-4 sm:p-10 md:p-16">

              <div className="max-w-[1260px] mx-auto grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="rounded-2xl border border-[#cfd5db] bg-white px-5 py-6 text-center shadow-[0_1px_0_rgba(255,255,255,0.8)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(19,40,58,0.12)] sm:px-6 sm:py-7"
                  >
                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#EFF5F7] text-[#004F73]">
                      {service.icon}
                    </div>
                    <h3 className="mb-3 text-lg font-bold text-[#263238] sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mx-auto max-w-[290px] text-base leading-relaxed text-[#666666]">
                      {service.description}
                    </p>
                  </motion.div>
                ))}
              </div>

            </div>

            <div className="mt-5 text-center">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md border border-[#004F73] px-4 py-2 text-sm font-bold text-[#004F73]"
              >
                About Us →
              </Link>
            </div>
          </div>
        </section>

        <JourneyCta />

        {/* Projects Section */}
        <section className="px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20">
          <div className="mx-auto">
            <div className="mb-8 text-center sm:mb-10">
              <div className="mb-4 flex justify-center">
                <SectionBadge
                  label={'OUR PORTFOLIO'}
                />
              </div>
              <h2 className="font-syne text-[30px] font-bold leading-tight text-[#27323c] sm:text-[40px]">
                Featured Masterpieces
              </h2>
            </div>

            <div className="mb-8 flex flex-wrap justify-center gap-2 sm:gap-3">
              {projectCategories.map((category) => {
                const isActive = selectedCategory === category;

                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-md border border-[#004F73] px-3 py-1 text-[14px] font-[700] uppercase tracking-[0.04em] transition-colors sm:px-3.5 ${isActive
                      ? " bg-[#6d9db7] text-white"
                      : " bg-white text-[#004F73] hover:bg-[#eff5f8]"
                      }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {isProjectsLoading ? (
              <div className="flex justify-center py-8">
                <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-[#0c557d]"></div>
              </div>
            ) : portfolioProjects.length === 0 ? (
              <div className="py-8 text-center text-lg font-semibold text-[#2f3a44]">
                No projects found.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)] w-full px-2 sm:px-8 lg:px-20">
                {portfolioProjects.map((project) => {
                  const mainImage = project.threeDImage || project.imageUrls?.[0] || "";
                  const projectTitle =
                    project.name?.trim() || project.client?.trim() || `Project ${project.id}`;

                  return (
                    <article
                      key={project.id}
                      className="group relative overflow-hidden rounded-[10px] bg-[#d9e4ea] shadow-[0_10px_20px_rgba(35,62,88,0.08)] border-[1px] border-[#E0E0E0] aspect-[16/10]"
                    >
                      <Link
                        to={`/projects/${project.id}`}
                        className="block h-full w-full"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      >
                        <div className="absolute inset-0">
                          <ImageWithFallbackText
                            src={buildImageUrl(mainImage)}
                            alt={`${projectTitle} - 3D View`}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            fallbackText="Image not available"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/5 pointer-events-none" />
                        </div>

                        <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[#374957] shadow-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </div>

                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white z-10">
                          <div className="min-w-0">
                            <h3 className="truncate text-[15px] font-bold leading-tight sm:text-[20px]">
                              {projectTitle}
                            </h3>
                            <p className="mt-1 text-[16px] text-white/85">{project.location || "Location"}</p>
                          </div>
                        </div>
                      </Link>
                    </article>
                  );
                })}
              </div>
            )}

            <div className="mt-8 text-center">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-md border border-[#004F73] px-4 py-2 text-sm font-bold text-[#004F73]"
              >
                Explore All Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <TestimonialSection />

        <CompletedProjectsSection />

        <ContactUsSection />

        <TrustedBySlider />
      </div>
    </>

  );
};

export default Home;
