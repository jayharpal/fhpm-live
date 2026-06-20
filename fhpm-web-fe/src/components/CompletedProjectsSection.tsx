import imageBefore from "../assets/ImageBefore.webp";
import imageAfter from "../assets/imageAfter.webp";
import SectionBadge from "./SectionBadge";
import BeforeAfterSlider from "./BeforeAfterSlider";

const CompletedProjectsSection = () => {
  return (
    <section className="px-4 py-14 sm:px-6 md:px-8 md:py-16">
      <div className="mx-auto w-full text-center">
        <div className="mb-4">
          <SectionBadge label="Our Work" />
        </div>

        <h2 className="mb-8 text-[30px] md:text-[40px] font-bold text-[#27323c] font-syne">
          Our Completed Projects
        </h2>
        <div className="grid gap-4 bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)] px-4 sm:px-8 lg:px-20">
          <div className="px-1 py-4 sm:px-10 mx-auto">
            <BeforeAfterSlider
              imageBefore={imageBefore}
              imageAfter={imageAfter}
              altBefore="Project - Before"
              altAfter="Project - After"
              className="h-auto sm:h-[420px] md:h-[500px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompletedProjectsSection;
