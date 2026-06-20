import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  X,
  MapPin,
  Building2,
  User,
  Ruler,
  ArrowLeft,
  HardHat,
  ArrowUpRight,
} from "lucide-react";
import NotFound from "../components/NotFound";
import { config } from "../config";
import ImageWithFallbackText from "../components/ImageWithFallbackText";
import SectionBadge from "../components/SectionBadge";
import TestimonialSection from "../components/TestimonialSection";
import { Helmet } from "react-helmet-async";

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
  isShowSlider?: boolean;
  createdAt: string;
  updatedAt: string;
}

interface SimilarProject {
  id: number;
  name: string;
  client?: string;
  location?: string;
  area?: string;
  threeDImage?: string;
}

const ProjectDetails = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showAllImages, setShowAllImages] = useState(false);

  // Similar projects state
  const [similarProjects, setSimilarProjects] = useState<SimilarProject[]>([]);
  const [loadingSimilar, setLoadingSimilar] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [scrollContainer, setScrollContainer] = useState<HTMLDivElement | null>(
    null
  );

  const buildImageUrl = (url: string) => {
    if (!url) return "";
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }
    return `${config.apiBaseUrl}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  // Function to convert Google Drive link to direct image URL
  const getDirectImageUrl = (driveLink: string) => {
    // Check if it's a Google Drive link
    if (driveLink.includes("drive.google.com")) {
      // Handle different Google Drive URL formats
      let fileId = "";

      // Format: https://drive.google.com/file/d/{fileId}/view
      const filePattern = /\/file\/d\/([^/]+)/;
      // Format: https://drive.google.com/open?id={fileId}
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
    return driveLink; // Return original link if not a Google Drive link
  };

  // Function to fetch similar projects
  const fetchSimilarProjects = async (page: number) => {
    if (!project?.type || loadingSimilar) return;

    try {
      setLoadingSimilar(true);
      const response = await fetch(
        `${config.apiBaseUrl
        }/projects/list?page=${page}&perPage=10&type=${encodeURIComponent(
          project.type
        )}&exceptProjectId=${projectId}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch similar projects");
      }

      const data = await response.json();

      setSimilarProjects((prev) =>
        page === 1 ? data.data : [...prev, ...data.data]
      );
      setHasMore(data.data.length > 0 && page < data.metadata.totalPages);
    } catch (err) {
      console.error("Error fetching similar projects:", err);
    } finally {
      setLoadingSimilar(false);
    }
  };

  // Handle scroll for infinite loading
  const handleScroll = () => {
    if (!scrollContainer || loadingSimilar || !hasMore) {
      // Remove scroll listener if there are no more projects
      if (scrollContainer && !hasMore) {
        scrollContainer.removeEventListener("scroll", handleScroll);
      }
      return;
    }

    const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
    if (scrollWidth - scrollLeft - clientWidth < 100) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      fetchSimilarProjects(nextPage);
    }
  };

  // Initialize scroll container ref
  const scrollContainerRef = (el: HTMLDivElement) => {
    // Remove existing listener if any
    if (scrollContainer) {
      scrollContainer.removeEventListener("scroll", handleScroll);
    }

    if (el) {
      setScrollContainer(el);
      el.addEventListener("scroll", handleScroll);
    }
  };

  // Cleanup scroll listener
  useEffect(() => {
    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener("scroll", handleScroll);
        setScrollContainer(null); // Reset scroll container
      }
    };
  }, [scrollContainer, hasMore]);

  // Reset scroll container when projectId changes
  useEffect(() => {
    if (scrollContainer) {
      scrollContainer.removeEventListener("scroll", handleScroll);
      setScrollContainer(null);
    }
  }, [projectId]);

  // Reset and fetch similar projects when projectId changes
  useEffect(() => {
    const resetAndFetchSimilarProjects = async () => {
      setSimilarProjects([]);
      setCurrentPage(1);
      setHasMore(true);

      // Wait for project details to be loaded
      if (project?.type) {
        try {
          setLoadingSimilar(true);
          const response = await fetch(
            `${config.apiBaseUrl
            }/projects/list?page=1&perPage=10&type=${encodeURIComponent(
              project.type
            )}&exceptProjectId=${projectId}`
          );

          if (!response.ok) {
            throw new Error("Failed to fetch similar projects");
          }

          const data = await response.json();
          setSimilarProjects(data.data);
          setHasMore(data.data.length > 0 && 1 < data.metadata.totalPages);
        } catch (err) {
          console.error("Error fetching similar projects:", err);
        } finally {
          setLoadingSimilar(false);
        }
      }
    };

    resetAndFetchSimilarProjects();
  }, [projectId, project?.type]);

  // Add debug log for similar projects state
  useEffect(() => {
    console.log("Similar projects state:", similarProjects);
  }, [similarProjects]);

  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${config.apiBaseUrl}/projects/details/${projectId}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch project details");
        }

        const data = await response.json();
        setProject(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    if (projectId) {
      window.scrollTo({ top: 0, behavior: "instant" });
      fetchProjectDetails();
    }
  }, [projectId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-vogue"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500 text-center">
          <h2 className="text-2xl font-bold mb-2">Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return <NotFound />;
  }

  const nextImage = () => {
    if (currentImageIndex === project.imageUrls.length - 1) {
      setCurrentImageIndex(0);
    } else {
      setCurrentImageIndex((prev) => prev + 1);
    }
  };

  const previousImage = () => {
    if (currentImageIndex === 0) {
      setCurrentImageIndex(project.imageUrls.length - 1);
    } else {
      setCurrentImageIndex((prev) => prev - 1);
    }
  };

  return (
    <>
      <Helmet>
        <title>
          {project?.name} | Fountainhead Project Management
        </title>

        <meta
          name="description"
          content={project?.description}
        />

        <meta
          name="keywords"
          content={`${project?.name}, Project Management, Construction Project, Hospitality Project`}
        />

        <meta
          property="og:title"
          content={project?.name}
        />

        <meta
          property="og:description"
          content={project?.description}
        />

        <meta
          property="og:image"
          content={project?.threeDImage ? buildImageUrl(project.threeDImage) : undefined}
        />

        <link
          rel="canonical"
          href={`https://yourdomain.com/projects/${project?.id}`}
        />
      </Helmet>
      
      <div className="min-h-screen bg-white">
        {/* Hero Banner */}
        <div className="py-5">
          {project.threeDImage && (
            <section className="relative mt-20 aspect-[16/10] overflow-hidden md:aspect-[16/9]">
              <ImageWithFallbackText
                src={buildImageUrl(project.threeDImage)}
                alt={`${project.name} - 3D View`}
                className="h-full w-full object-cover"
                fallbackText="Image not available"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 px-6 pb-8 sm:px-10 md:px-16">
                <h1 className="font-syne text-2xl text-center font-bold capitalize text-white drop-shadow-lg sm:text-5xl md:text-[64px]">
                  {project.name?.trim() || project.client?.trim() || `Project ${project.id}`}
                </h1>
              </div>
            </section>
          )}
        </div>

        <div className="mx-auto px-4 py-10 sm:px-6 md:px-8">

          {/* Info Card */}
          <div className="mb-10 rounded-2xl px-4 py-6 sm:px-16 sm:py-16"
            style={{
              background:
                "linear-gradient(180deg, #dde9f0 1%, #eaf2f7 40%, #f5f9fc 70%, #ffffff 100%)",
            }}>
            {/* Type badge */}
            {project.type && (
              <span className="mb-3 inline-block rounded border border-[#c8dce8] bg-white px-2.5 py-0.5 text-[14px] font-bold uppercase tracking-widest text-[#3a7a9c]">
                {project.type}
              </span>
            )}

            {/* Project name */}
            <h2 className="mb-5 font-syne text-2xl font-bold text-[#1e2d3a] sm:text-[32px]">
              {project.name?.trim() || project.client?.trim() || `Project ${project.id}`}
            </h2>

            {/* 4 info chips */}
            <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="flex flex-col gap-1.5 rounded-xl border border-[#dce9f0] bg-white px-4 py-3 shadow-sm">
                <User className="h-5 w-5 text-[#0c557d]" />
                <p className="text-xl font-semibold text-[#1e2d3a]">{project.client || "—"}</p>
                <p className="text-[16px] text-[#8a9fab]">Client</p>
              </div>
              <div className="flex flex-col gap-1.5 rounded-xl border border-[#dce9f0] bg-white px-4 py-3 shadow-sm">
                <MapPin className="h-5 w-5 text-[#0c557d]" />
                <p className="text-xl font-semibold text-[#1e2d3a]">{project.location || "—"}</p>
                <p className="text-[16px] text-[#8a9fab]">Location</p>
              </div>
              <div className="flex flex-col gap-1.5 rounded-xl border border-[#dce9f0] bg-white px-4 py-3 shadow-sm">
                <Ruler className="h-5 w-5 text-[#0c557d]" />
                <p className="text-xl font-semibold text-[#1e2d3a]">{project.area || "—"}</p>
                <p className="text-[16px] text-[#8a9fab]">Area</p>
              </div>
              <div className="flex flex-col gap-1.5 rounded-xl border border-[#dce9f0] bg-white px-4 py-3 shadow-sm">
                <HardHat className="h-5 w-5 text-[#0c557d]" />
                <p className="text-xl font-semibold text-[#1e2d3a]">{project.architect || "—"}</p>
                <p className="text-[16px] text-[#8a9fab]">Architect</p>
              </div>
            </div>

            {/* Description */}
            {project.description && (
              <p className="text-sm leading-7 text-[#5e6d7a] sm:text-base">
                <span className="font-bold text-[#1e2d3a]">
                  {project.name?.trim() || project.client?.trim()}{" "}
                </span>
                {project.description}
              </p>
            )}
          </div>

          {/* Project Gallery */}
          {project.imageUrls.length > 0 && (
            <div className="w-full mb-12 bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)] px-2 sm:px-8 lg:px-20">

              <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
                {project.imageUrls.map((url, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setCurrentImageIndex(index);
                      setShowAllImages(true);
                    }}
                    className={`cursor-pointer overflow-hidden rounded-xl bg-[#d7e3ea] ${index === 0 ? "col-span-2 aspect-[16/7] lg:col-span-3" : "aspect-[4/3]"
                      }`}
                  >
                    <ImageWithFallbackText
                      src={buildImageUrl(url)}
                      alt={`${project.name} - Image ${index + 1}`}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      fallbackText="Image not available"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <TestimonialSection />

          {/* Similar Projects  */}
          {(loadingSimilar || similarProjects.length > 0) && (
            <section className="mt-10 rounded-[16px] bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)] px-4 py-10 sm:px-8 sm:py-14 md:rounded-[48px] md:px-16">
              <div className="mb-8 flex flex-col items-center gap-3 text-center">
                <SectionBadge label="SIMILER WORK" />
                <h2 className="font-syne text-2xl font-bold text-[#1e2d3a] sm:text-3xl md:text-4xl">
                  Explore Other Similer ProJects
                </h2>
              </div>

              {loadingSimilar && similarProjects.length === 0 ? (
                <div className="flex justify-center py-8">
                  <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-[#0c557d]"></div>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {similarProjects.map((similarProject, idx) => {
                    const simTitle = similarProject.name?.trim() || similarProject.client?.trim() || `Project ${similarProject.id}`;
                    return (
                      <article
                        key={similarProject.id}
                        className="group relative overflow-hidden rounded-[10px] bg-[#d9e4ea] shadow-[0_10px_20px_rgba(35,62,88,0.08)] border-[1px] border-[#E0E0E0] aspect-[16/10] cursor-pointer"
                        onClick={() => {
                          window.scrollTo({ top: 0, behavior: "instant" });
                          navigate(`/projects/${similarProject.id}`);
                        }}
                      >
                        <div className="absolute inset-0">

                          <ImageWithFallbackText
                            src={buildImageUrl(similarProject.threeDImage || "")}
                            alt={`${simTitle} - 3D View`}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            fallbackText="Image not available"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                        </div>

                        <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[#374957] shadow-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10">
                          <ArrowUpRight className="h-4 w-4" />
                        </div>

                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white z-10">
                          <div className="min-w-0">
                            <p className="truncate text-[15px] font-bold leading-tight sm:text-[20px]">{simTitle}</p>
                            {similarProject.location && (
                              <p className="mt-1 text-[16px] text-white/85">{similarProject.location}</p>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                  {loadingSimilar && (
                    <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-[#e7eff4]">
                      <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-[#0c557d]"></div>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}
          {!loadingSimilar && similarProjects.length === 0 && (
            <p className="py-6 text-sm text-[#8a9fab]">No similar projects found.</p>
          )}
        </div>

        {/* Lightbox Modal */}
        {showAllImages && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
            <button
              onClick={() => setShowAllImages(false)}
              className="absolute right-4 top-4 text-white hover:text-gray-300"
            >
              <X className="h-8 w-8" />
            </button>
            <div className="relative w-full max-w-4xl">
              <ImageWithFallbackText
                src={buildImageUrl(project.imageUrls[currentImageIndex] || "") || undefined}
                alt={`${project.name} - Image ${currentImageIndex + 1}`}
                className="max-h-[80vh] w-full rounded-xl object-contain"
                fallbackText="Image not available"
              />
              <button
                onClick={previousImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black/70"
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black/70"
              >
                <ChevronRight className="h-8 w-8" />
              </button>
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                {project.imageUrls.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`h-2 w-2 rounded-full ${index === currentImageIndex ? "bg-white" : "bg-white/40"
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>

  );
};

export default ProjectDetails;
