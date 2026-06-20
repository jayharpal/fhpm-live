import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import ImageWithFallbackText from "../components/ImageWithFallbackText";
import TestimonialHeroSection from "../components/TestimonialHeroSection";
import { config } from "../config";
import { Helmet } from "react-helmet-async";

type TestimonialCard = {
  id: number;
  name: string;
  role: string;
  projectName: string;
  image: string;
  quote: string;
};

type TestimonialResponse = {
  data: TestimonialCard[];
  metadata: {
    currentPage: number;
    perPage: number;
    totalPages: number;
    totalRecords: number;
  };
};

const Testimonial = () => {
  const [testimonialCards, setTestimonialCards] = useState<TestimonialCard[]>([]);

  const buildImageUrl = (url: string) => {
    if (!url) return "";
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }
    return `${config.apiBaseUrl}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchTestimonials = async () => {
      try {
        const response = await fetch(
          `${config.apiBaseUrl}/testimonials/list?page=1&perPage=100&sort=true&pageName=testimonial`
        );

        if (!response.ok) {
          return;
        }

        const data: TestimonialResponse = await response.json();
        setTestimonialCards(data.data || []);
      } catch {
        setTestimonialCards([]);
      }
    };

    fetchTestimonials();
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Client Testimonials | Fountainhead Project Management Pvt. Ltd.
        </title>

        <meta
          name="description"
          content="Read what our clients say about Fountainhead Project Management and our successful project delivery services."
        />

        <meta
          name="keywords"
          content="Client Reviews, Project Management Testimonials, Customer Feedback, Construction Consultancy Reviews"
        />

        <meta
          property="og:title"
          content="Client Testimonials | Fountainhead Project Management"
        />

        <meta
          property="og:description"
          content="See why clients trust Fountainhead Project Management."
        />

        <link
          rel="canonical"
          href="https://yourdomain.com/testimonial"
        />
      </Helmet>

      <div className="min-h-screen bg-white">
        <TestimonialHeroSection />

        <div className="container mx-auto px-4 pb-8 pt-20 sm:px-6 md:px-8 md:pb-10 md:pt-24">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)] px-4 sm:px-8 lg:px-20">
            {testimonialCards.map((item) => (
              <article
                key={item.id}
                className="grid gap-4 rounded-2xl bg-white p-5 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] sm:grid-cols-[120px_1fr] sm:gap-5"
              >
                <div className="flex flex-col items-center sm:items-start">
                  <div className="overflow-hidden rounded-lg bg-[#f2f4f7]">
                    <ImageWithFallbackText
                      src={buildImageUrl(item.image)}
                      alt={item.name}
                      className="h-60 w-60 sm:h-[120px] sm:w-[120px] object-cover"
                      fallbackText={item.name}
                    />
                  </div>
                  <h3 className="mt-4 sm:mt-3 text-center sm:text-left text-base font-bold leading-tight text-[#1f2f3a] sm:text-lg">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-center sm:text-left text-xs text-[#8a9199] sm:text-sm">{item.role}</p>
                </div>

                <div className="flex flex-col">
                  <div className="mb-3 flex items-center gap-1 sm:justify-start justify-center">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4 w-4 sm:h-5 sm:w-5 fill-[#f3ac45] text-[#f3ac45]"
                      />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm leading-6 text-[#2d3640] break-all">
                    {item.quote}
                  </p>
                  <p className="mt-auto pt-4 text-sm sm:text-base font-bold text-[#035a82]">
                    {item.projectName}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>

  );
};

export default Testimonial;
