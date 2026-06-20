import { useEffect } from "react";
import ContactUsSection from "../components/ContactUsSection";
import { Helmet } from "react-helmet-async";

const ContactUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Contact Us | Fountainhead Project Management Pvt. Ltd.
        </title>

        <meta
          name="description"
          content="Contact Fountainhead Project Management for project planning, consultancy, project execution, and management services."
        />

        <meta
          name="keywords"
          content="Contact Project Management Company, Project Consultancy Contact, Construction Management Services"
        />

        <meta
          property="og:title"
          content="Contact Us | Fountainhead Project Management"
        />

        <meta
          property="og:description"
          content="Get in touch with our project management experts."
        />

        <link
          rel="canonical"
          href="https://yourdomain.com/contact"
        />
      </Helmet>

      <div className="min-h-screen bg-white pt-32 pb-12 font-nunito">
        <ContactUsSection
          badgeLabel="Contact Us"
          title="Get In Touch"
          helperTitle="WE'RE HERE TO HELP YOU"
          heading="Let's Bring Your Project To Life"
        />
      </div>
    </>
  );
};

export default ContactUs;