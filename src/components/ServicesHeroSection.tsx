import SectionBadge from "./SectionBadge";

type ServiceType = "dm" | "pmc";

interface ServicesHeroSectionProps {
    selectedService: ServiceType;
    onServiceChange: (service: ServiceType) => void;
    // description: string;
}

const ServicesHeroSection = ({
    selectedService,
    onServiceChange,
}: ServicesHeroSectionProps) => {
    return (
        <section className='px-4 pb-8 pt-20 sm:px-6 md:px-8 md:pb-2 md:pt-24'>
            <div className="mx-auto rounded-[16px] md:rounded-[48px] px-4 sm:px-8 md:px-12 py-12 md:py-16 text-center"
                style={{
                    background:
                        "linear-gradient(180deg, #dde9f0 1%, #eaf2f7 40%, #f5f9fc 70%, #ffffff 100%)",
                }}>
                <div className="mb-4 sm:mb-6 flex justify-center">
                    <SectionBadge
                        label={'OUR SERVICES'}
                    />
                </div>

                <h2 className="mx-auto text-balance text-[38px] sm:text-[64px] font-bold leading-[1.15] text-[#27323c] font-syne">
                    From <span className="text-[#6298B1]">Blueprint</span> to Built <br /><span className="text-[#6298B1]">Reality</span>
                </h2>

                <p className="mx-auto mt-4 sm:mt-6 max-w-3xl text-base sm:text-xl md:text-2xl font-semibold text-[#666666] md:text-[28px]">
                    Comprehensive project management solutions across all stages of construction, ensuring quality, efficiency, and timely delivery.
                </p>
            </div>

            <div className="mt-14 flex w-full justify-center sm:mt-16">
                <div className="relative grid w-full max-w-4xl grid-cols-2 items-stretch rounded-2xl border border-[#C5D7E0] bg-[linear-gradient(180deg,#F8FCFF_0%,#EEF5F9_100%)] p-2 shadow-[0_16px_40px_rgba(60,93,112,0.14)] sm:rounded-2xl sm:gap-2">
                    <span
                        className={`pointer-events-none absolute left-2 top-2 bottom-2 w-[calc(50%-0.5rem)] rounded-xl bg-[linear-gradient(135deg,#6298B1_0%,#4E7F95_100%)] shadow-[0_12px_28px_rgba(78,127,149,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:rounded-2xl ${
                            selectedService === "pmc" ? "translate-x-0" : "translate-x-full"
                        }`}
                    />
                    <button
                        type="button"
                        onClick={() => onServiceChange("pmc")}
                        className={`relative z-10 flex min-h-[2.5rem] items-center justify-center overflow-hidden rounded-2xl px-4 py-3 text-center text-xs font-bold tracking-[0.01em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:rounded-2xl sm:px-7 sm:py-3 sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AA8BD] focus-visible:ring-offset-2 active:scale-[0.985] ${selectedService === "pmc"
                                ? "text-white"
                            : "text-[#4A6676] hover:bg-white/55 hover:text-[#2F4E60]"
                            }`}
                        aria-pressed={selectedService === "pmc"}
                    >
                        <span className="relative z-10 block w-full text-center transition-colors duration-500">Project Management Consultancy (PMC)</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => onServiceChange("dm")}
                        className={`relative z-10 flex min-h-[2.5rem] items-center justify-center overflow-hidden rounded-2xl px-4 py-3 text-center text-xs font-bold tracking-[0.01em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:rounded-2xl sm:px-7 sm:py-3 sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AA8BD] focus-visible:ring-offset-2 active:scale-[0.985] ${selectedService === "dm"
                                ? "text-white"
                            : "text-[#4A6676] hover:bg-white/55 hover:text-[#2F4E60]"
                            }`}
                        aria-pressed={selectedService === "dm"}
                    >
                        <span className="relative z-10 block w-full text-center transition-colors duration-500">Development Management (DM)</span>
                    </button>
                </div>
            </div>

        </section>
    );
};

export default ServicesHeroSection;
