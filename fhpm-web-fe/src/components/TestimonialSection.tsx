import { useEffect, useState } from "react";
import { ArrowRight, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import ImageWithFallbackText from "./ImageWithFallbackText";
import SectionBadge from "./SectionBadge";
import { config } from "../config";

export interface TestimonialItem {
  id: number;
  name: string;
  designation: string;
  quote: string;
  projectName: string;
  imageSrc?: string;
}

interface ApiTestimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  projectName?: string;
  image?: string;
}

interface TestimonialSectionProps {
  badgeLabel?: string;
  title?: string;
  viewAllTo?: string;
  testimonials?: TestimonialItem[];
}

const TestimonialSection = ({
  badgeLabel = "Testimonial",
  title = "What Our Client Say",
  viewAllTo = "/testimonial",
  testimonials,
}: TestimonialSectionProps) => {
  const [fetchedTestimonials, setFetchedTestimonials] = useState<TestimonialItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (testimonials) return;
    fetch(`${config.apiBaseUrl}/testimonials/list?sort=true`)
      .then((res) => res.json())
      .then((data: { data?: ApiTestimonial[] }) => {
        const items = (data.data ?? []).map((t) => ({
          id: t.id,
          name: t.name,
          designation: t.role,
          quote: t.quote,
          projectName: t.projectName ?? "",
          imageSrc: t.image
            ? t.image.startsWith("http")
              ? t.image
              : `${config.apiBaseUrl}${t.image}`
            : undefined,
        }));
        setFetchedTestimonials(items);
      })
      .catch(() => { });
  }, [testimonials]);

  const activeTestimonials = testimonials ?? fetchedTestimonials;
  const totalTestimonials = activeTestimonials.length;

  useEffect(() => {
    if (isPaused || totalTestimonials <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalTestimonials);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, [isPaused, totalTestimonials]);

  if (!totalTestimonials) {
    return null;
  }

  return (
    <section className="px-3 py-6 sm:px-6 md:px-8 sm:py-12 md:py-16">
      <div className="mx-auto w-full rounded-[16px] bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)] px-3 py-5 text-center sm:px-6 sm:py-12 md:rounded-[48px]">
        <div className="mb-4">
          <SectionBadge label={badgeLabel} />
        </div>

        <h2 className="font-syne mb-5 text-[24px] font-bold text-[#27323c] sm:text-[30px] sm:mb-8 md:text-[40px]">
          {title}
        </h2>

        <div
          className="mx-auto w-full max-w-5xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative mx-auto h-[520px] w-full max-w-[1080px] overflow-hidden rounded-[12px] border border-[#D9D9D9] bg-[#ffff] shadow-[0_4px_12px_rgba(0,0,0,0.08)] sm:h-[500px] md:h-[388px]">
            {activeTestimonials.map((testimonial, index) => (
              <article
                key={testimonial.id}
                className={`absolute inset-0 transition-opacity duration-700 ${index === activeIndex ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
              >
                <div className="flex h-full flex-col md:grid md:grid-cols-[380px_1fr]">
                  <div className="flex items-center justify-center px-5 pt-5 sm:px-8 sm:pt-8 md:p-8">
                    {testimonial.imageSrc ? (
                      <div className="h-[220px] w-full max-w-[340px] overflow-hidden rounded-[12px] sm:h-[260px] md:h-[330px] md:w-[340px]">
                        <ImageWithFallbackText
                          src={testimonial.imageSrc}
                          alt={testimonial.name}
                          className="h-full w-full object-cover"
                          fallbackText="Image not available"
                        />
                      </div>
                    ) : (
                      <div className="flex h-[220px] w-full max-w-[340px] items-center justify-center rounded-[12px] bg-[#ECECEC] sm:h-[260px] md:h-[330px] md:w-[340px]">
                        <UserRound className="h-20 w-20 text-[#6a7f8f]" />
                      </div>
                    )}
                  </div>

                  <div className="flex h-full flex-col justify-between px-5 pb-6 pt-5 text-left sm:px-7 sm:pb-8 sm:pt-6 md:px-7 md:py-8">
                    <div className="space-y-3 sm:space-y-0">
                      <h3 className="text-[16px] font-[700] text-[#27323C] sm:text-[18px]">
                        {testimonial.name}
                      </h3>

                      <p className="text-[14px] font-medium text-[#6B6B6B] sm:mt-1 sm:text-[16px]">
                        {testimonial.designation}
                      </p>

                      <p className="max-w-[520px] break-all text-[15px] leading-7 text-[#6F6C8F] sm:mt-6 sm:text-[18px] sm:leading-[44px]">
                        &quot;{testimonial.quote}&quot;
                      </p>
                    </div>

                    <p className="mt-4 text-[15px] font-[700] text-[#004F73] sm:mt-0 sm:text-[18px]">
                      {testimonial.projectName || "Project Name"}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5">
          {activeTestimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              className={`rounded-full transition-all duration-300 ${index === activeIndex ? "h-2 w-10 bg-[#6da8c4] sm:h-2.5 sm:w-14" : "h-2 w-2 bg-[#c9cfd6] sm:h-2.5 sm:w-2.5"
                }`}
            />
          ))}
        </div>

        <div className="mt-8">
          <Link
            to={viewAllTo}
            className="inline-flex items-center gap-2 rounded-md border border-[#004F73] px-4 py-2 text-sm font-bold text-[#004F73]"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
