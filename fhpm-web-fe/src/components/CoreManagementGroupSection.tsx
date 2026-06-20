import { Building2 } from "lucide-react";
import SectionBadge from "./SectionBadge";

export interface ManagementRole {
  designation: string;
  jobProfile: string;
}

interface CoreManagementGroupSectionProps {
  roles: ManagementRole[];
}

const cardSpanClasses = [
  "md:col-span-2",
  "md:col-span-4",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-4",
  "md:col-span-2",
];

const CoreManagementGroupSection = ({ roles }: CoreManagementGroupSectionProps) => {
  return (
    <section className="">
      <div className="mx-auto px-4 py-8 sm:py-10 md:py-20 md:px-8">
        <div className="mb-5 flex justify-center">
          <SectionBadge label="STRATEGY & PLANNING" />
        </div>

        <h2 className="mb-8 sm:mb-10 text-center text-[30px] md:text-[40px] font-bold text-[#263238] font-syne">
          Core Management Group
        </h2>

        <div className="grid gap-3 sm:gap-4 md:grid-cols-6 px-4 sm:px-8 md:px-20 bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)]">
          {roles.map((role, index) => (
            <article
              key={role.designation}
              className={`rounded-2xl border border-[#E0E0E0] bg-white px-4 sm:px-5 py-5 sm:py-6 text-center shadow-[0_10px_30px_rgba(12,85,125,0.06)] ${
                cardSpanClasses[index] ?? "md:col-span-2"
              }`}
            >
              <div className="mx-auto mb-4 sm:mb-6 flex h-12 sm:h-16 w-12 sm:w-16 items-center justify-center rounded-xl bg-[#EFF5F7] text-[#004F73]
              ">
                <Building2 className="h-6 sm:h-8 w-6 sm:w-8" strokeWidth={1.9} />
              </div>
              <h3 className="mb-2 text-base sm:text-[20px] font-bold text-[#263238] font-nunito">
                {role.designation}
              </h3>
              <p className="mx-auto max-w-[34rem] text-sm sm:text-base leading-5 text-[#666666]">
                {role.jobProfile}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreManagementGroupSection;