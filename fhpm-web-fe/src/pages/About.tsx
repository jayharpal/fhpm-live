import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import OurStorySection from "../components/OurStorySection";
import AboutIntroSection from "../components/AboutIntroSection";
import AchievementsSection from "../components/AchievementsSection";
import OurExpertsSection, { type TeamMember } from "../components/OurExpertsSection";
import CoreManagementGroupSection from "../components/CoreManagementGroupSection";
import DeliveryExecutionForceSection from "../components/DeliveryExecutionForceSection";
import akshay1 from "../assets/galleryImg2.webp";
import akshay2 from "../assets/galleryImg8.webp";
import TrustedBySlider from "../components/TrustedBySlider";
import GallerySection from "../components/GallerySection";
import { Helmet } from "react-helmet-async";

const teamStructure = {
  office: [
    {
      designation: "Design Coordinator",
      jobProfile:
        "All the design will be checked by design coordinator along with technical coordinator",
      experience: "4 Years",
    },
    {
      designation: "Audit Engineer",
      jobProfile:
        "Conducting technical audits, quality inspections, and compliance assessments to ensure adherence to project specifications, safety regulations, and industry standards. Evaluating construction, MEP, or manufacturing processes, identifying deviations, and recommending corrective actions for improved efficiency and quality",
      experience: "3 Years",
    },
    {
      designation: "Project Head",
      jobProfile:
        "Coordination with Client, Value Research for team building and resource mobilization, Finalization of all the major aspects of the Project",
      experience: "7–10 Years",
    },
    {
      designation: "Procurement Assistant",
      jobProfile:
        "Sourcing suppliers, negotiating contracts, managing purchasing processes, and ensuring timely delivery of goods and services",
      experience: "3 Years",
    },
    {
      designation: "Sr. Project Technical Coordinator",
      jobProfile:
        "Coordination with Interior Designer, Architect, Contractor & other Consultants for Value Engineering, Procurement Assistance & Planning, Technical Planning & Co-ordination",
      experience: "5–10 Years",
    },
    {
      designation: "HR / Admin",
      jobProfile:
        "Managing HR functions: recruitment, employee relations, performance management, training & development, payroll, compliance, workplace culture. Administrative coordination with Site office, Client's office, Suppliers etc. Record Keeping for Stock, bills & Invoices, Services, etc.",
      experience: "2 Years",
    },
    {
      designation: "Project Control Manager",
      jobProfile:
        "Responsible for overseeing project planning, cost control, scheduling, process optimization, risk management and training & development",
      experience: "4 Years",
    },

  ],
  site: [
    {
      designation: "Project Managers",
      jobProfile:
        "Overseeing and managing all aspects of construction projects: timely completion, quality control, cost management, adherence to safety and regulatory standards. Coordination with stakeholders, supervising on-site activities, resolving technical issues, ensuring efficient execution of the project",
      experience: "5–20 Years",
    },
    {
      designation: "Site Engineer / Supervisor (Civil)",
      jobProfile:
        "For site technical coordination & supervision, having exposure to Civil and finishes works",
      experience: "3–8 Years",
    },
    {
      designation: "Site Engineer (MEP / Interior)",
      jobProfile:
        "For site technical coordination & supervision, having exposure to Civil and finishes works",
      experience: "3–8 Years",
    },
    {
      designation: "Site Administrator / Purchase & Store Manager",
      jobProfile:
        "For site coordination for all site administration & purchase & Record management",
      experience: "3–8 Years",
    },
  ],
};

const About = () => {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on initial load
    window.scrollTo(0, 0);

    // Only scroll to bottom if explicitly requested
    if (location.hash === "#scroll-bottom") {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [location]);

  return (
    <>
      <Helmet>
        <title>
          About Us | Fountainhead Project Management Pvt. Ltd.
        </title>

        <meta
          name="description"
          content="Learn about Fountainhead Project Management Pvt. Ltd., a leading project management consultancy specializing in construction management, project planning, execution, monitoring, and delivery excellence."
        />

        <meta
          name="keywords"
          content="Fountainhead Project Management, Project Management Consultancy, Construction Project Management, Project Planning, Project Monitoring, Project Execution, Engineering Consultancy, Hospitality Projects, Infrastructure Projects"
        />

        <meta
          property="og:title"
          content="About Us | Fountainhead Project Management"
        />

        <meta
          property="og:description"
          content="Discover Fountainhead Project Management's expertise in project planning, construction management, project delivery, and consultancy services."
        />

        <link
          rel="canonical"
          href="https://yourdomain.com/about"
        />
      </Helmet>

      <div className="min-h-screen bg-white font-nunito">
        <div className="">
          <OurStorySection />

          <AboutIntroSection />

          <AchievementsSection />

          <OurExpertsSection
            members={[
              {
                name: "Akshay Seth",
                location: "Founder & Managing Director",
                bio: "Akshay Sheth is the founder and Managing Director of Fountainhead Project Management Pvt. Ltd., a firm he established in 2012 with a clear mandate — to bring structured, process-driven project management to India's construction industry. A post-graduate in Project Management with over 13 years of experience, Akshay leads the organisation across strategy, client relationships, and project delivery oversight. Under his stewardship, Fountainhead has delivered more than 20 hospitality projects across Gujarat, partnering with internationally recognised brands. In 2016, he was honoured as Project Management Consultant of the Year at the Hospitality Leaders Industry Choice Awards — a recognition of his commitment to excellence and leadership in the field.",
                photo: akshay1,
              },
              {
                name: "Jeet Parsana",
                location: "Director",
                bio: "Jeet Parsana is a Director at Fountainhead Project Management Pvt. Ltd., having joined the firm in 2020 and progressively assuming a central leadership role across its operations, technical oversight, and strategic growth functions. He holds a Master's degree in Construction Engineering, a qualification that equips him with both the technical rigour and the systems-level thinking essential for complex project environments. Since joining Fountainhead, Jeet has been instrumental in strengthening the firm's operational discipline, elevating delivery standards across active engagements, and expanding its client base through focused business development.",
                photo: akshay2,
              },
            ] satisfies TeamMember[]}
          />

          <CoreManagementGroupSection roles={teamStructure.office} />

          <DeliveryExecutionForceSection roles={teamStructure.site} />

          <GallerySection />

          {/* <TestimonialSection /> */}

          <TrustedBySlider />


          {/* Key Differentiators Section */}
          {/* <section className="py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-green-vogue mb-12 text-center font-oswald">
              Key Differentiators
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="relative">
                <div className="absolute -left-4 top-0 w-2 h-full bg-[#6298b1] rounded-full"></div>
                <div className="bg-white rounded-xl p-6 shadow-lg transform hover:scale-[1.02] transition-transform duration-300 h-full">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#6298b1] rounded-full flex items-center justify-center mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-green-vogue font-oswald">
                      Comprehensive SOP Framework
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start group">
                      <CheckCircle2 className="h-5 w-5 mx-auto text-[#6298b1] mt-1 mr-2 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <p className="text-shuttle-gray text-sm">
                        Over 100 meticulously developed SOPs covering all
                        project phases—from Greenfield Activities and Design
                        Preparation to MEPF (Mechanical, Electrical, Plumbing &
                        Firefighting), Interior Execution, Final Inspections,
                        and Handover.
                      </p>
                    </li>
                    <li className="flex items-start group">
                      <CheckCircle2 className="h-5 w-5 text-[#6298b1] mt-1 mr-2 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <p className="text-shuttle-gray text-sm">
                        A custom-built ERP system integrates and optimizes these
                        SOPs, ensuring consistency and streamlined operations
                        across all project levels.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-4 top-0 w-2 h-full bg-green-vogue rounded-full"></div>
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 shadow-lg transform hover:scale-[1.02] transition-transform duration-300 h-full">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-green-vogue rounded-full flex items-center justify-center mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-green-vogue font-oswald">
                      Streamlined Workflow
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {[
                      "Master Schedule for high-level planning",
                      "45-Day Schedule for milestones",
                      "Design List & Progression",
                      "QC & Material Inspections",
                      "Error Identification & Solutions",
                      "Weekly On-Site Meetings",
                      "Monthly Review Presentations",
                      "Audit System & Transparency",
                      "Comprehensive Records",
                      "Accuracy & Reliability",
                    ].map((item, index) => (
                      <div key={index} className="flex items-start group">
                        <CheckCircle2 className="h-5 w-5 text-green-vogue mt-1 mr-2 flex-shrink-0 group-hover:scale-110 transition-transform" />
                        <p className="text-shuttle-gray text-sm">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-4 top-0 w-2 h-full bg-[#6298b1] rounded-full"></div>
                <div className="bg-white rounded-xl p-6 shadow-lg transform hover:scale-[1.02] transition-transform duration-300 h-full">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#6298b1] rounded-full flex items-center justify-center mr-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-green-vogue font-oswald">
                      Real Time Progress Monitoring
                    </h3>
                  </div>
                  <div className="flex items-start group">
                    <CheckCircle2 className="h-5 w-5 text-[#6298b1] mt-1 mr-2 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <p className="text-shuttle-gray text-sm">
                      Continuous tracking of Planned vs. Feasible vs. Actual
                      Dates to ensure adherence to project timelines.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        </div>
      </div>
    </>
  );
};

export default About;
