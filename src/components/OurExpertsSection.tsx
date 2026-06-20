import SectionBadge from "./SectionBadge";
import { Divider } from "@mui/material";

export interface TeamMember {
  name: string;
  location: string;
  bio: string;
  photo: string;
}

interface OurExpertsSectionProps {
  members: TeamMember[];
}

const OurExpertsSection = ({ members }: OurExpertsSectionProps) => {
  return (
    <section className="px-4 py-8 sm:py-10 md:py-20 md:px-8">
      <div className="mx-auto bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)] px-2 md:px-0">
        {/* Badge */}
        <div className="mb-5 flex justify-center">
          <SectionBadge label="OUR TEAM" />
        </div>

        {/* Heading */}
        <h2 className="mb-8 sm:mb-12 text-center text-2xl sm:text-3xl md:text-[40px] font-bold text-[#27323c] font-syne">
          Our Experts
        </h2>

        {/* Cards */}
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 px-2 sm:px-8 md:px-24">
          {members.map((member, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-[#dce6ec] bg-white shadow-sm transition-shadow hover:shadow-md p-3 sm:p-4"
            >
              {/* Photo */}
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="h-full w-full object-cover object-top rounded-2xl"
                  loading="lazy"
                />
              </div>

              {/* Info */}
              <div className="p-3 sm:p-5">
                <h3 className="mb-0.5 text-[16px] sm:text-[20px] font-bold text-[#1f2f3b] font-nunito">
                  {member.name}
                </h3>
                <div className="mb-3 flex items-center gap-1 text-[16px] text-[#6b7f8b]">
                  {/* <MapPin className="h-3.5 w-3.5 shrink-0" /> */}
                  <span>{member.location}</span>
                </div>
                <Divider className="my-6 sm:my-10 border-[#e1e9ef]" />
                <p className="mt-3 text-[16px] sm:text-[16px] leading-6 text-[#5b6870]">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurExpertsSection;
