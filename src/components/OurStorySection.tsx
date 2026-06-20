import SectionBadge from "./SectionBadge";

interface OurStorySectionProps {
    className?: string;
    badgeText?: string;
    title?: string;
    highlightWords?: string[];
    subtitle?: string;
}

const OurStorySection: React.FC<OurStorySectionProps> = ({
    badgeText = "OUR STORY",
    subtitle = "Building success stories with a perfect beginning, middle, and end.",
}) => {

    return (
        <section className="px-4 pb-8 pt-20 sm:px-6 md:px-8 md:pb-10 md:pt-24">
            <div className="mx-auto rounded-[16px] md:rounded-[48px] px-4 py-16 text-center sm:px-10 sm:py-16"
                style={{
                    background:
                        "linear-gradient(180deg, #dde9f0 1%, #eaf2f7 40%, #f5f9fc 70%, #ffffff 100%)",
                }}>
                <div className="mb-6 flex justify-center">
                    <SectionBadge
                        label={badgeText}
                    />
                </div>

                <h2 className="mx-auto text-balance text-[38px] sm:text-[64px] font-bold leading-[1.15] text-[#27323c]  font-syne">

                    <h2 className="mx-auto  text-balance text-[38px] sm:text-[64px] font-bold leading-[1.15] text-[#27323c] font-syne">
                        Redefining the <span className="text-[#6298B1]">Blueprint</span> <br/> of <span className="text-[#6298B1]">Construction </span>
                    </h2>
                </h2>

                <p className="mx-auto mt-6 max-w-3xl text-lg font-semibold text-[#666666] sm:text-[24px]">
                    {subtitle}
                </p>
            </div>
        </section>
    );
};

export default OurStorySection;