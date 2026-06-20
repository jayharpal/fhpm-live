import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import about1 from "../assets/about1.webp";
import about2 from "../assets/about2.webp";

const AboutIntroSection = () => {
  return (
    <section className="px-4 py-8 sm:py-12 md:py-16">
      <div className="grid max-w-screen-xl mx-auto gap-4 sm:gap-8 md:gap-14 lg:grid-cols-2">
        {/* First Image */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="overflow-hidden rounded-xl order-1 lg:order-1"
        >
          <img
            src={about1}
            alt="Fountainhead site view"
            className="h-[220px] w-full sm:h-[380px] sm:w-full object-cover grayscale"
            loading="lazy"
          />
        </motion.div>

        {/* First Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-base sm:text-[20px] leading-6 sm:leading-7 text-[#313b44] order-2 lg:order-2"
        >
          <p>
            <span className="font-bold text-[20px] sm:text-[24px] uppercase tracking-[0.08em] text-[#0c557d]">
              Fountainhead
            </span>{" "}
            {/* is a paradigm shift that will freshen up the way construction industry thinks and works. We bring to table some of the most important factors that were missing in conventional methods of building practices. By applying intelligence to the conception to delivery-of any construction entire process - project, we help you bring down not only just costs but also a significant amount of time and efforts. Our indigenous S.M.A.R.T. Project Management System runs on principles of transparency, quality, and harmony. */}
            Project Management Pvt. Ltd. is an ISO 9001:2015 certified organisation specialising in construction project development and management, with a sustained track record of over a decade across hospitality, residential, commercial, industrial, and institutional sectors in Gujarat and across India.
            <p className="mt-4 md:mt-6">
              Established in 2012, the firm has served as the principal project management partner on more than 20 hospitality developments — encompassing brands such as Lemon Tree Premier, Ramada by Wyndham, The Fern Hotels & Resorts, Sarovar Portico, and Four Points by Sheraton — representing an aggregate built area exceeding 30 lakh square feet.
            </p>

          </p>
        </motion.div>

        {/* Second Image */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="overflow-hidden rounded-xl order-3 lg:order-4"
        >
          <img
            src={about2}
            alt="Fountainhead completed project"
            className="h-[220px] w-full sm:h-[380px] sm:w-full object-cover grayscale"
            loading="lazy"
          />
        </motion.div>

        {/* Second Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="flex flex-col justify-between text-base sm:text-[20px] leading-6 sm:leading-7 text-[#313b44] order-4 lg:order-3"
        >
          <p>
            <span className="font-bold text-[20px] sm:text-[24px] text-[#0c557d]">Fountainhead operates through two structured service models:</span>
            {/* act as a
            vital resource for highly experienced professionals, competent
            agencies, appropriate tools & techniques to facilitate and deliver
            projects successfully. We understand and implement the fundamentals
            of a construction project while taking care of the triple
            parameters of time, costs, and quality to achieve optimal outcome
            in the end. We are a bridge between client's need and availability
            of resources - be it technologies, systems, or supplies. At every
            level we challenge the status quo and make things happen in time,
            every time. */}
            <p className="mt-4 md:mt-6">
              <span className="font-bold text-[20px] sm:text-[24px]">
                Development Management (DM) Model:
              </span>
              <p>
                designed for clients who require complete end-to-end development stewardship
              </p>
            </p>
            <p className="mt-4 md:mt-6">
              <span className="font-bold text-[20px] sm:text-[24px]">
                Project Management Consultancy (PMC) Services:
              </span>
              <p>
                designed for clients seeking structured professional oversight of an ongoing development.
              </p>
            </p>
          </p>

          <div className="mt-6">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-md border border-[#004F73] px-4 py-2 text-sm font-bold text-[#004F73]"
            >
              Explore All Services
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutIntroSection;