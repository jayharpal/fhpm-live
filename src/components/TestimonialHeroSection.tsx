import SectionBadge from "./SectionBadge";

const TestimonialHeroSection = () => {
    return (
        <section className={`mx-auto px-4 pb-8 pt-20 sm:px-6 md:px-8 md:pb-10 md:pt-24`}>
            <div className="mx-auto rounded-[16px] md:rounded-[48px] px-4 py-16 text-center sm:px-14 sm:py-16"
                style={{
                    background:
                        "linear-gradient(180deg, #dde9f0 1%, #eaf2f7 40%, #f5f9fc 70%, #ffffff 100%)",
                }}>
                <div className="mb-6 flex justify-center">
                    <SectionBadge
                        label={'FEATURED DEVELOPMENTS'}
                    />
                </div>

                <h2 className="mx-auto text-balance text-[38px] sm:text-[64px] font-bold leading-[1.15] text-[#27323c]  font-syne">
                    The <span className="text-[#6298B1]">Foundation</span> of Our <br/> <span className="text-[#6298B1]">Reputation</span>
                </h2>


                <p className="mx-auto mt-6 max-w-3xl text-base font-semibold text-[#495660] sm:text-[28px]">
                    Real feedback from industry leaders who trust us to manage and deliver their most valuable investments
                </p>
            </div>
        </section>
    );
};

export default TestimonialHeroSection;
