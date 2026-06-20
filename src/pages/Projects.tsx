import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { config } from "../config";
import ImageWithFallbackText from "../components/ImageWithFallbackText";
import SectionBadge from "../components/SectionBadge";
import { Helmet } from "react-helmet-async";

interface Project {
  id: number;
  name: string;
  area: string;
  description: string;
  type: string;
  location: string;
  client: string;
  architect: string;
  details: string;
  imageUrls: string[];
  threeDImage: string;
  createdAt: string;
  updatedAt: string;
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

const Projects = () => {
  const projectCategories = [
    "All",
    "Hospitality",
    "Residential",
    "Commercial",
    "Industrial",
    "Institutional",
    "Special Building",
  ];

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const buildImageUrl = (url: string) => {
    if (!url) return "";
    const resolvedUrl = getDirectImageUrl(url);
    if (resolvedUrl.startsWith("http://") || resolvedUrl.startsWith("https://")) {
      return resolvedUrl;
    }
    return `${config.apiBaseUrl}${resolvedUrl.startsWith("/") ? "" : "/"}${resolvedUrl}`;
  };

  // Function to convert Google Drive link to direct image URL
  const getDirectImageUrl = (driveLink: string) => {
    if (driveLink?.includes("drive.google.com")) {
      let fileId = "";
      const filePattern = /\/file\/d\/([^/]+)/;
      const openPattern = /[?&]id=([^&]+)/;

      const fileMatch = driveLink.match(filePattern);
      const openMatch = driveLink.match(openPattern);

      if (fileMatch) {
        fileId = fileMatch[1];
      } else if (openMatch) {
        fileId = openMatch[1];
      }

      if (fileId) {
        return `https://lh3.googleusercontent.com/d/${fileId}`;
      }
    }
    return driveLink;
  };

  const fetchProjects = async (page: number) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${config.apiBaseUrl}/projects/list?page=${page}&perPage=12`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch projects");
      }

      const data: ProjectResponse = await response.json();

      setProjects((prev) => (page === 1 ? data.data : [...prev, ...data.data]));

      setHasMore(data.data.length > 0 && page < data.metadata.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      fetchProjects(nextPage);
    }
  };

  useEffect(() => {
    fetchProjects(1);
    window.scrollTo(0, 0);
  }, []);

  const filteredProjects = projects.filter((project) =>
    selectedCategory === "All" ? true : project.type === selectedCategory
  );

  return (
    <>
      <Helmet>
        <title>
          Projects | Fountainhead Project Management Pvt. Ltd.
        </title>

        <meta
          name="description"
          content="Discover our successfully completed and ongoing hospitality, commercial, residential, and infrastructure projects."
        />

        <meta
          name="keywords"
          content="Project Portfolio, Construction Projects, Hospitality Projects, Commercial Projects, Infrastructure Projects"
        />

        <meta
          property="og:title"
          content="Projects | Fountainhead Project Management"
        />

        <meta
          property="og:description"
          content="Explore our portfolio of successfully managed projects."
        />

        <link
          rel="canonical"
          href="https://yourdomain.com/projects"
        />
      </Helmet>
      <div className="min-h-screen">
        <div className="mx-auto px-4 pb-8 pt-20 sm:px-6 md:px-8 md:pb-10 md:pt-24">
          <section className="mb-10 rounded-[16px] px-4 py-12 text-center sm:px-8 md:mb-12 md:rounded-[48px] md:px-12 md:py-16"
            style={{
              background:
                "linear-gradient(180deg, #dde9f0 1%, #eaf2f7 40%, #f5f9fc 70%, #ffffff 100%)",
            }}>
            <div className="mx-auto max-w-3xl">
              <div className="mb-4 flex justify-center">
                <SectionBadge
                  label={'FEATURED DEVELOPMENTS'}
                />
              </div>

              <h2 className="mx-auto text-balance text-[38px] sm:text-[64px] font-bold leading-[1.15] text-[#27323c]  font-syne">
                Where <span className="text-[#6298B1]">Vision</span> Meets<br className="hidden md:inline" /> Ground<span className="text-[#6298B1]"> Reality</span>
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-[18px] text-[#666666] sm:text-[24px] font-semibold">
                Comprehensive project management solutions across all stages of
                construction, ensuring quality, efficiency, and timely delivery.
              </p>
            </div>
          </section>

          <section className="rounded-[16px] py-6 sm:px-6 sm:py-8 md:rounded-[48px] md:px-8">
            <div className="mb-8 flex flex-wrap justify-center gap-2 sm:gap-3">
              {projectCategories.map((category) => {
                const isActive = selectedCategory === category;

                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-md border border-[#004F73] px-3 py-1 text-[14px] font-[700] uppercase tracking-[0.04em] transition-colors sm:px-3.5 ${isActive
                      ? "bg-[#6d9db7] text-white"
                      : "bg-white text-[#004F73] hover:bg-[#eff5f8]"
                      }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {filteredProjects.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)] px-5 sm:px-8 lg:px-20">
                {filteredProjects.map((project) => {
                  const projectTitle =
                    project.name?.trim() || project.client?.trim() || `Project ${project.id}`;
                  const projectImage = buildImageUrl(
                    project.threeDImage || project.imageUrls?.[0] || ""
                  );

                  return (
                    <article
                      key={project.id}
                      className="group relative overflow-hidden rounded-[10px] bg-[#d9e4ea] shadow-[0_10px_20px_rgba(35,62,88,0.08)] border-[1px] border-[#E0E0E0] aspect-[16/10]"
                    >
                      <Link
                        to={`/projects/${project.id}`}
                        className="block h-full w-full"
                        onClick={() => {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        <div className="absolute inset-0">
                          <ImageWithFallbackText
                            src={projectImage}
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

            {!loading && !filteredProjects.length && !error && (
              <div className="py-10 text-center text-sm font-semibold text-[#5e6975]">
                No projects found for this category.
              </div>
            )}
          </section>

          {loading && (
            <div className="flex justify-center mt-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0c557d]"></div>
            </div>
          )}

          {error && <div className="text-red-500 text-center mt-8">{error}</div>}

          {!loading && hasMore && (
            <div className="flex justify-center mt-8">
              <button
                onClick={loadMore}
                className="rounded-md border border-[#6a98b1] bg-white px-7 py-2 text-sm font-semibold text-[#4d7d97] transition-colors hover:bg-[#eef5f8]"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
    </>

  );
};

export default Projects;
