import { useEffect, useState } from "react";
import {
  ClipboardList,
  Users,
  FileSearch,
  Pencil,
  Settings,
  Calendar,
  ClipboardCheck,
  FileText,
  Shield,
  Clock,
  FileSpreadsheet,
  UserCheck,
  HandHeart,
  ScanSearch,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import ServicesHeroSection from "../components/ServicesHeroSection";
import DynamicServicesSection from "../components/DynamicServicesSection";
import { Helmet } from "react-helmet-async";

type ServiceType = "dm" | "pmc";

// Project Management Consultancy Service Content
const pmcPreConstructionItems = [
  {
    title: "Planning & Scheduling",
    icon: <Calendar className="w-6 h-6" />,
    description: "We believe in open, honest communication and keep your best interests at the heart of everything.",
  },
  {
    title: "Appointment of Design Team",
    icon: <Users className="w-6 h-6" />,
    description: "Your goals are our priority. We customize our approach to ensure a smooth and satisfying real estate.",
  },
  {
    title: "Resource identification and Acquisition",
    icon: <FileSearch className="w-6 h-6" />,
    description: "Our team's expertise ensures professionalism and reliability, making your real estate journey seamless.",
  },
  {
    title: "Design Preparation & Defining Standards & Execution Plan",
    icon: <Pencil className="w-6 h-6" />,
    description: "We believe in open, honest communication and keep your best interests at the heart of everything.",
  },
  {
    title: "Defining Construction Management & Administrative Process",
    icon: <Settings className="w-6 h-6" />,
    description: "Your goals are our priority. We customize our approach to ensure a smooth and satisfying real estate.",
  },
  {
    title: "Concise Scheduling",
    icon: <Clock className="w-6 h-6" />,
    description: "Our team's expertise ensures professionalism and reliability, making your real estate journey seamless.",
  },
  {
    title: "Defining Review Mechanism & Execution Plan",
    icon: <ClipboardCheck className="w-6 h-6" />,
    description: "We believe in open, honest communication and keep your best interests at the heart of everything.",
  },
];

const pmcExecutionItems = [
  {
    title: "Appointment of Contractors",
    icon: <UserCheck className="w-6 h-6" />,
    description: "We believe in open, honest communication and keep your best interests at the heart of everything.",
  },
  {
    title: "Master Scheduling",
    icon: <Calendar className="w-6 h-6" />,
    description: "Your goals are our priority. We customize our approach to ensure a smooth and satisfying real estate.",
  },
  {
    title: "Managing Quality Control and Checks",
    icon: <ClipboardCheck className="w-6 h-6" />,
    description: "Our team's expertise ensures professionalism and reliability, making your real estate journey seamless.",
  },
  {
    title: "Coordination With all involved",
    icon: <Users className="w-6 h-6" />,
    description: "We believe in open, honest communication and keep your best interests at the heart of everything.",
  },
  {
    title: "Monitor and Maintain Records & Register",
    icon: <FileSpreadsheet className="w-6 h-6" />,
    description: "Your goals are our priority. We customize our approach to ensure a smooth and satisfying real estate.",
  },
  {
    title: "Design Alterations Coordination",
    icon: <Pencil className="w-6 h-6" />,
    description: "Our team's expertise ensures professionalism and reliability, making your real estate journey seamless.",
  },
  {
    title: "Claim Prevention & Progress Billing",
    icon: <Shield className="w-6 h-6" />,
    description: "We believe in open, honest communication and keep your best interests at the heart of everything.",
  },
  {
    title: "Review of Progress against the Master Schedule",
    icon: <FileText className="w-6 h-6" />,
    description: "Your goals are our priority. We customize our approach to ensure a smooth and satisfying real estate.",
  },
  {
    title: "Inspection & Reporting to client on project detail",
    icon: <ClipboardList className="w-6 h-6" />,
    description: "Our team's expertise ensures professionalism and reliability, making your real estate journey seamless.",
  },
];

const pmcHandoverItems = [
  {
    title: "Final Inspection Post Completion",
    icon: <HandHeart className="w-6 h-6" />,
    subItems: [
      "The PM Consultant ensures the transition from construction to operations is smooth, compliant, and well-documented.",
      "This is a critical closeout phase that confirms the project meets all contractual safety and quality standards.",
      "Validate system performance (mechanical, electrical, safety systems), ensure readiness for operation or occupancy.",
    ],
  },
  {
    title: "Contract Closeout / Warranties",
    icon: <ScanSearch className="w-6 h-6" />,
    subItems: [
      "Deliver operations manuals, warranties, and maintenance plans.",
      "Final quality report (a quality assurance closeout document).",
      "Formal sign-off by the client confirming project acceptance.",
    ],
  },
];

// Development Management Service Content
const dmPreConstructionItems = [
  {
    title: "Project Definition & Standardization",
    icon: <ClipboardList className="w-6 h-6" />,
    description: "Establishing clear project goals, scope boundaries and standardized processes to align all teams from day one.",
  },
  {
    title: "Integration & Team Formation",
    icon: <Users className="w-6 h-6" />,
    description: "Assembling the core project team, defining roles and integrating all stakeholders into a unified structure.",
  },
  {
    title: "Design Coordination",
    icon: <Pencil className="w-6 h-6" />,
    description: "Aligning deliverables across architecture, interiors, MEP and structure to ensure a conflict-free output.",
  },
  {
    title: "Planning, Sequencing & Scheduling",
    icon: <Calendar className="w-6 h-6" />,
    description: "Creating a master program using CPM and Gantt charts with logical sequencing and baseline schedule.",
  },
  {
    title: "Budgeting",
    icon: <FileSpreadsheet className="w-6 h-6" />,
    description: "Developing a comprehensive project budget covering civil, MEP, finishes, FF&E, and contingencies.",
  },
  {
    title: "Tendering & Agency Appointments",
    icon: <UserCheck className="w-6 h-6" />,
    description: "Preparing tender documents, evaluating bids and finalizing contractor appointments through a transparent process.",
  },
  {
    title: "Create Project Manual",
    icon: <FileText className="w-6 h-6" />,
    description: "Compiling SOPs, communication protocols, approval workflows and quality standards for all participants.",
  },
  {
    title: "Site Feasibility & Market Advisory",
    icon: <FileSearch className="w-6 h-6" />,
    description: "Evaluating site conditions, infrastructure and market potential to support sound investment decisions.",
  },
  {
    title: "Brand & Hotel Operator Selection",
    icon: <Shield className="w-6 h-6" />,
    description: "Identifying and appointing the right hotel brand or operator aligned with the project's positioning and vision.",
  },
  {
    title: "Consultant Identification, Tendering & Appointment",
    icon: <Users className="w-6 h-6" />,
    description: "Sourcing, evaluating and appointing all specialist consultants required for design and technical delivery.",
  },
  {
    title: "Value Engineering",
    icon: <Settings className="w-6 h-6" />,
    description: "Reviewing design and specifications to optimize cost without compromising quality or functionality.",
  },
  {
    title: "Statutory Approvals Management",
    icon: <ClipboardCheck className="w-6 h-6" />,
    description: "Managing all regulatory submissions, liaising with authorities and tracking approvals for timely clearances.",
  },
];

const dmExecutionItems = [
  {
    title: "Site Mobilization",
    icon: <UserCheck className="w-6 h-6" />,
    description: "Setting up site infrastructure, safety systems and contractor mobilization for smooth construction commencement.",
  },
  {
    title: "Staff Deputation",
    icon: <Users className="w-6 h-6" />,
    description: "Deploying experienced site supervision personnel for day-to-day technical decision-making on site.",
  },
  {
    title: "Technical Assessment",
    icon: <FileSearch className="w-6 h-6" />,
    description: "Ongoing review of drawings, materials and methods to ensure compliance with design intent and specifications.",
  },
  {
    title: "System Implementation",
    icon: <Settings className="w-6 h-6" />,
    description: "Rolling out ERP and digital tools for real-time monitoring of progress, costs and quality.",
  },
  {
    title: "Overall Coordination",
    icon: <Users className="w-6 h-6" />,
    description: "Orchestrating daily activities across all contractors, consultants and suppliers to keep the project on track.",
  },
  {
    title: "Maintain Records",
    icon: <FileSpreadsheet className="w-6 h-6" />,
    description: "Maintaining daily reports, MOM, inspection logs, drawing registers and correspondence for accountability.",
  },
  {
    title: "Quality Control and Checks",
    icon: <ClipboardCheck className="w-6 h-6" />,
    description: "Implementing QA/QC processes including inspections, material testing and checklists for quality compliance.",
  },
  {
    title: "Logistic & Material Management",
    icon: <FileSearch className="w-6 h-6" />,
    description: "Coordinating deliveries and site storage to avoid delays, reduce wastage and maintain construction progress.",
  },
  {
    title: "Billing Approvals",
    icon: <ClipboardList className="w-6 h-6" />,
    description: "Reviewing and certifying contractor invoices against actual work done for timely and accurate payments.",
  },
  {
    title: "Reporting & Communications",
    icon: <FileText className="w-6 h-6" />,
    description: "Producing progress reports and dashboards to maintain transparency and enable informed decision-making.",
  },
  {
    title: "Material Procurement & Rate Negotiation",
    icon: <FileSpreadsheet className="w-6 h-6" />,
    description: "Sourcing materials at competitive rates through market analysis, vendor negotiations and bulk procurement.",
  },
  {
    title: "FF&E; & OS&E; Procurement Management",
    icon: <ScanSearch className="w-6 h-6" />,
    description: "Managing the procurement of all furniture, fixtures, equipment and operating supplies per brand standards.",
  },
  {
    title: "Monthly Cost-to-Complete Forecast",
    icon: <Clock className="w-6 h-6" />,
    description: "Preparing monthly projections of remaining costs to ensure budget control and financial transparency.",
  },
  {
    title: "Brand Compliance & Design Review Management",
    icon: <Shield className="w-6 h-6" />,
    description: "Ensuring all design and construction outputs align with hotel brand standards through regular review cycles.",
  },
  {
    title: "Safety Management & EHS Compliance",
    icon: <Shield className="w-6 h-6" />,
    description: "Implementing site safety plans, EHS audits and incident reporting to maintain a safe working environment.",
  },
];

const dmResourceItems = [
  {
    title: "All Design Resources",
    icon: <Users className="w-6 h-6" />,
    description: "Identifying and managing all design professionals - architects, interior designers and specialist consultants.",
  },
  {
    title: "Construction Agencies",
    icon: <UserCheck className="w-6 h-6" />,
    description: "Selecting and managing civil contractors and specialist execution agencies through performance monitoring.",
  },
  {
    title: "Logistic & Material Suppliers",
    icon: <FileSearch className="w-6 h-6" />,
    description: "Establishing supply chain frameworks for timely procurement and delivery of construction materials.",
  },
  {
    title: "Staff Deputation",
    icon: <Users className="w-6 h-6" />,
    description: "Deploying qualified on-site staff including project managers, site engineers and QA/QC personnel.",
  },
  {
    title: "Innovation & Technology",
    icon: <ScanSearch className="w-6 h-6" />,
    description: "Leveraging BIM, ERP systems and digital reporting platforms to enhance coordination and efficiency.",
  },
];

const dmCloseoutItems = [
  {
    title: "Final Inspection",
    icon: <HandHeart className="w-6 h-6" />,
    description: "Conducting thorough snag inspections across all areas to identify and close defects before formal handover.",
  },
  {
    title: "Contract Closeout",
    icon: <ScanSearch className="w-6 h-6" />,
    description: "Formally closing all contractor agreements, resolving pending claims and releasing retentions post-completion.",
  },
  {
    title: "Warranties Handover",
    icon: <FileText className="w-6 h-6" />,
    description: "Compiling and transferring all equipment, material and workmanship warranties to the client for future reference.",
  },
  {
    title: "As Built Drawings",
    icon: <Pencil className="w-6 h-6" />,
    description: "Preparing accurate as-built drawing sets reflecting all on-site changes for facility management and future works.",
  },
  {
    title: "Pre-Opening Co-ordination with Hotel Brand",
    icon: <Users className="w-6 h-6" />,
    description: "Coordinating with the hotel brand team for pre-opening readiness, staff training and operational setup.",
  },
  {
    title: "DLP Monitoring & Post-Handover Support",
    icon: <ClipboardCheck className="w-6 h-6" />,
    description: "Managing the defect liability period, tracking rectifications and providing continued support post-handover.",
  },
];

const serviceContent = {
  dm: {
    sections: [
      {
        sectionLabel: "STAGE 1",
        sectionTitle: "Pre-Construction Stage",
        items: dmPreConstructionItems,
      },
      {
        sectionLabel: "STAGE 2",
        sectionTitle: "Resource Management",
        items: dmResourceItems,
      },
      {
        sectionLabel: "STAGE 3",
        sectionTitle: "Execution Stage",
        items: dmExecutionItems,
      },
      {
        sectionLabel: "STAGE 4",
        sectionTitle: "Closeout Stage",
        items: dmCloseoutItems,
      },
    ],
  },
  pmc: {
    sections: [
      {
        sectionLabel: "STAGE 1",
        sectionTitle: "Pre-Construction Stage",
        items: pmcPreConstructionItems,
      },
      {
        sectionLabel: "STAGE 2",
        sectionTitle: "Execution Stage",
        items: pmcExecutionItems,
      },
      {
        sectionLabel: "STAGE 3",
        sectionTitle: "Handover Stage",
        items: pmcHandoverItems,
      },
    ],
  },
} as const;

const Services = () => {
  const location = useLocation();
  const [selectedService, setSelectedService] = useState<ServiceType>("pmc");

  const activeContent = serviceContent[selectedService];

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
          Services | Fountainhead Project Management Pvt. Ltd.
        </title>

        <meta
          name="description"
          content="Explore our project management services including planning, scheduling, monitoring, procurement assistance, cost control, quality assurance, and project execution."
        />

        <meta
          name="keywords"
          content="Project Management Services, Construction Management, Planning Services, Cost Control, Quality Management, Procurement Assistance"
        />

        <meta
          property="og:title"
          content="Our Services | Fountainhead Project Management"
        />

        <meta
          property="og:description"
          content="Comprehensive project management services from concept to completion."
        />

        <link
          rel="canonical"
          href="https://yourdomain.com/services"
        />
      </Helmet>
      
      <div className="min-h-screen bg-white">
        <ServicesHeroSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        {activeContent.sections.map((section, index) => (
          <DynamicServicesSection
            key={`${section.sectionTitle}-${index}`}
            items={section.items}
            sectionLabel={section.sectionLabel}
            sectionTitle={section.sectionTitle}
          />
        ))}
      </div>
    </>
  );
};

export default Services;
