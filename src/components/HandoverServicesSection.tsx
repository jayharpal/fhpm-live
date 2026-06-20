import React from "react";
import SectionBadge from "./SectionBadge";

export interface ServiceItem {
  title: string;
  icon: React.ReactNode;
  description?: string;
  subItems?: string[];
}

interface HandoverServicesSectionProps {
  items: ServiceItem[];
  sectionLabel?: string;
  sectionTitle?: string;
}

const HandoverServicesSection = ({
  items,
  sectionLabel = "STAGE 3",
  sectionTitle = "Handover Stage",
}: HandoverServicesSectionProps) => {
  return (
    <section className="px-4 py-10 sm:py-14 md:py-20">
      <div className="mx-auto">
        <div className="mb-8 sm:mb-12 flex flex-col items-center gap-3">
          <div className="mb-4 sm:mb-6 flex justify-center">
            <SectionBadge label={sectionLabel} />
          </div>
          <h2 className="text-center text-2xl sm:text-[40px] font-bold text-[#263238] font-syne">
            {sectionTitle}
          </h2>
        </div>
 
        <div className="grid gap-4 px-4 sm:grid-cols-2 sm:px-4 md:px-20 bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)]">
          {items.map((item, index) => (
            <article
              key={index}
              className="flex flex-col rounded-2xl border border-[#E0E0E0] bg-white p-4 sm:p-5 md:p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-3 flex h-8 sm:h-10 w-8 sm:w-10 items-center justify-center rounded-lg text-[#004F73] sm:mb-4">
                {item.icon}
              </div>
              <h3 className="mb-3 text-base font-bold text-[#263238] font-nunito sm:text-lg md:text-[20px]">
                {item.title}
              </h3>
              {item.description && (
                <p className="text-xs leading-5 text-[#666666] sm:text-sm md:text-base">{item.description}</p>
              )}
              {!item.description && item.subItems && item.subItems.length > 0 && (
                <ul className="space-y-2.5">
                  {item.subItems.map((subItem, subIndex) => (
                    <li key={subIndex} className="flex items-start gap-2 text-xs leading-5 text-[#666666] sm:text-sm md:text-[15px]">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#666666]"></span>
                      <span>{subItem}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HandoverServicesSection;
