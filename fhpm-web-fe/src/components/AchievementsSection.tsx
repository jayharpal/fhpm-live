import { ShieldCheck, ScanSearch, BadgeCheck } from "lucide-react";
import SectionBadge from "./SectionBadge";
import ConsultantCertificate from "../assets/ConsultantCertificate.webp";
import CoverPage from "../assets/CoverPage.webp";
import awards01 from "../assets/awards01.webp";
import linkedin from "../assets/linkedin.webp";

const AchievementsSection = () => {
    return (
        <section className="px-4 py-8 sm:py-10 md:py-20 md:px-8">
            <div className="mx-auto w-full bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)] px-2 md:px-0"
            >
                <div className="px-2 sm:px-8 md:px-16">

                    <div className="mb-6 flex justify-center">
                        <SectionBadge
                            label="OUR ACHIEVEMENTS"
                        />
                    </div>

                    <h2 className="mb-6 sm:mb-8 text-center text-[30px] md:text-[40px] font-bold text-[#27323c] font-syne">
                        Great Work & Values
                    </h2>

                    <div className="grid grid-cols-1 gap-2 sm:gap-3 md:grid-cols-3">
                        <div className="overflow-hidden rounded-lg border border-[#cfd8de] bg-[#f4f8fb] h-[450px] md:h-[565px]">
                            <img
                                src={CoverPage}
                                alt="Consultants Review"
                                className="h-full w-full object-cover object-center"
                                loading="lazy"
                            />
                        </div>

                        <div className="grid gap-2 sm:gap-16 h-auto sm:h-auto md:h-[580px] md:grid-rows-2">
                            <div className="overflow-hidden rounded-lg border border-[#cfd8de] bg-white h-64 sm:h-72">
                                <img
                                    src={ConsultantCertificate}
                                    alt="Consultancy certificate"
                                    className="h-full w-full object-cover"
                                    loading="lazy"
                                />
                            </div>

                            <div className="overflow-hidden rounded-lg border border-[#cfd8de] bg-white h-48 sm:h-60">
                                <img
                                    src={linkedin}
                                    alt="LinkedIn recognition"
                                    className="h-full w-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-lg border border-[#cfd8de] bg-[#f4f8fb] h-[580px] md:h-[565px]">
                            <img
                                src={awards01}
                                alt="Hotelier Summit award"
                                className="h-full w-full object-cover object-center"
                                loading="lazy"
                            />
                        </div>
                    </div>

                    <div className="mt-6 sm:mt-8 md:mt-8 rounded-lg">
                        <h3 className="mb-2 sm:mb-3 text-base sm:text-lg md:text-[24px] font-bold text-[#0c557d] font-oswald leading-tight">
                            FountainHead Project Management Pvt. Ltd. Honored with Prestigious Industry Award
                        </h3>
                        <p className="mt-2 sm:mt-3 text-sm sm:text-base md:text-base leading-5 sm:leading-6 text-[#5b6870]">
                            Recognized as Project Management Consultant of the Year at the 2nd Edition Hospitality Leader's Industry Choice Awards
                        </p>
                        <p className="mt-2 sm:mt-3 text-sm sm:text-base md:text-base leading-5 sm:leading-6 text-[#5b6870]">
                            Mumbai, June 2-3, 2016 - FountainHead Project Management Pvt. Ltd., an award-winning Project Management and Construction Administration company, proudly announces its recognition at the 2nd Edition of the Hospitality Leader's Industry Choice Awards, held during the 7th Edition of the Hotelier Summit, India.
                        </p>
                        <p className="mt-2 sm:mt-3 text-sm sm:text-base md:text-base leading-5 sm:leading-6 text-[#5b6870]">
                            The prestigious event, hosted at JW Marriott Mumbai Sahar, brought together prominent hotel owners, operators, architects, interior designers, and developers from across the nation. The summit served as a vibrant platform for collaboration and innovation in the hospitality industry.
                        </p>
                        <p className="mt-2 sm:mt-3 text-sm sm:text-base md:text-base leading-5 sm:leading-6 text-[#5b6870]">
                            Among the highlights of the event was the presentation of awards across 17 esteemed categories. Akshay Sheth of FountainHead Project Management - Rajkot was honored with the title of Project Management Consultant of the Year, a testament to the company's dedication to excellence and leadership in project management.
                        </p>
                        <p className="mt-2 sm:mt-3 text-sm sm:text-base md:text-base leading-5 sm:leading-6 text-[#5b6870]">
                            We are proud to share this milestone and thank our clients, partners, and team members for their continued trust and support.
                        </p>
                    </div>

                    <div className="mt-12 sm:mt-20 grid gap-3 sm:gap-4 md:grid-cols-3 pb-4 md:pb-0">
                        <div className="rounded-lg border border-[#d3dbe0] bg-white p-3 sm:p-4">
                            <ShieldCheck className="mb-3 h-7 w-7 sm:h-8 sm:w-8 text-[#0c557d]" />
                            <h4 className="mb-2 text-base sm:text-[20px] font-[500] text-[#263238]">Integrity</h4>
                            <p className="text-sm sm:text-base leading-5 text-[#66757f]">
                                We believe in open, honest communication and keep your best interests at the heart of everything.
                            </p>
                        </div>

                        <div className="rounded-lg border border-[#d3dbe0] bg-white p-3 sm:p-4">
                            <ScanSearch className="mb-3 h-7 w-7 sm:h-8 sm:w-8 text-[#0c557d]" />
                            <h4 className="mb-2 text-base sm:text-[20px] font-[500] text-[#263238]">Customer-centered</h4>
                            <p className="text-sm sm:text-base leading-5 text-[#66757f]">
                                Your goals are our priority. We customize our approach to ensure a smooth and satisfying real estate journey.
                            </p>
                        </div>

                        <div className="rounded-lg border border-[#d3dbe0] bg-white p-3 sm:p-4">
                            <BadgeCheck className="mb-3 h-7 w-7 sm:h-8 sm:w-8 text-[#0c557d]" />
                            <h4 className="mb-2 text-base sm:text-[20px] font-[500] text-[#263238]">Quality Assurance</h4>
                            <p className="text-sm sm:text-base leading-5 text-[#66757f]">
                                Our hands-on expertise ensures professionalism and reliability, making your real estate journey seamless.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AchievementsSection;