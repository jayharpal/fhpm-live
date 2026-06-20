import { Building2, RefreshCcw } from "lucide-react";
import SectionBadge from "./SectionBadge";
import type { ManagementRole } from "./CoreManagementGroupSection";

interface DeliveryExecutionForceSectionProps {
  roles: ManagementRole[];
}

const DeliveryExecutionForceSection = ({ roles }: DeliveryExecutionForceSectionProps) => {
  return (
    <section className="">
      <div className="mx-auto w-full px-4 py-8 sm:py-10 md:py-20 md:px-8">
        <div className="mb-5 flex justify-center">
          <SectionBadge label="FIELD OPERATIONS" />
        </div>

        <h2 className="mb-8 sm:mb-10 text-center text-[30px] md:text-[40px] font-bold text-[#263238] font-syne">
          The Delivery & Execution Force
        </h2>

        <div className="grid items-stretch gap-3 sm:gap-4 md:grid-cols-2 px-4 sm:px-8 md:px-20 bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)]">
          {roles.map((role, index) => {
            const useRefreshIcon = index % 2 === 0;

            return (
              <article
                key={role.designation}
                className="flex h-full min-h-[308px] flex-col items-center justify-start overflow-hidden rounded-2xl border border-[#E0E0E0] bg-white px-4 sm:px-8 py-6 sm:py-10 text-center shadow-[0_16px_40px_rgba(12,85,125,0.08)]"
              >
                <div className="mb-4 sm:mb-6 flex h-12 sm:h-16 w-12 sm:w-16 items-center justify-center rounded-xl bg-[#EFF5F7] text-[#004F73]">
                  {useRefreshIcon ? (
                    <RefreshCcw className="h-6 sm:h-8 w-6 sm:w-8" strokeWidth={1.9} />
                  ) : (
                    <Building2 className="h-6 sm:h-8 w-6 sm:w-8" strokeWidth={1.9} />
                  )}
                </div>

                <h3 className="mb-2 sm:mb-3 text-base sm:text-[20px] font-bold leading-tight text-[#263238]">
                  {role.designation}
                </h3>

                <p className="max-w-[30rem] overflow-y-auto pr-1 text-xs sm:text-sm md:text-base leading-5 sm:leading-7 text-[#666666]">
                  {role.jobProfile}
                </p>
              </article>  
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DeliveryExecutionForceSection;