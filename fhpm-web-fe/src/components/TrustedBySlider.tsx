import ImageWithFallbackText from "./ImageWithFallbackText";
import JAPANEngineeringLogo from "../assets/JAPANEngineeringLOGO.webp";
import SadbhavnaLogo from "../assets/sadbhavnaLOGO.webp";
import UrjaLogo from "../assets/UrjaLOGO.webp";
import MAXLogo from "../assets/MAXLOGO.webp";
import TheFernLogo from "../assets/thefernLOGO.webp";
import PantaloonsLogo from "../assets/pantaloonsLOGO.webp";
import AcrolawnsLogo from "../assets/AcrolawnsLOGO.webp";
import WestsideLogo from "../assets/westsideLOGO.webp";
import RadissonLogo from "../assets/RadissonLOGO.webp";
import LemonLogo from "../assets/lemonLOGO.webp";
import MCLogo from "../assets/mcLOGO.webp";
import RamadaLogo from "../assets/RamadaLOGO.webp";
import JhaveriLogo from "../assets/JhaveriLOGO.webp";
import InoxLogo from "../assets/InoxLOGO.webp";
import KitchenSolLogo from "../assets/KitchenSolLOGO.webp";
import BridgeLogo from "../assets/bridgeLOGO.webp";
import SarovarLogo from "../assets/SarovarLOGO.webp";
import A2Logo from "../assets/A2LOGO.webp";

export interface TrustedLogoItem {
    src: string;
    alt: string;
    className: string;
    hideOnMobile?: boolean;
}

interface TrustedBySliderProps {
    title?: string;
    disclaimer?: string;
}

const trustedLogos: TrustedLogoItem[] = [
    {
        src: JAPANEngineeringLogo,
        alt: "JAPAN Engineering",
        className:
            "max-h-8 sm:max-h-12 max-w-[90px] sm:max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
    },
    {
        src: SadbhavnaLogo,
        alt: "Sadbhavna",
        className:
            "scale-[1.5] sm:scale-[1.75] max-h-8 sm:max-h-12 max-w-[90px] sm:max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
    },
    {
        src: UrjaLogo,
        alt: "Urja",
        className:
            "scale-[1.5] sm:scale-[1.75] max-h-8 sm:max-h-12 max-w-[90px] sm:max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
    },
    {
        src: MAXLogo,
        alt: "MAX",
        className:
            "max-h-8 sm:max-h-12 max-w-[90px] sm:max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
    },
    {
        src: TheFernLogo,
        alt: "The Fern",
        className:
            "max-h-8 sm:max-h-12 max-w-[90px] sm:max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
    },
    {
        src: PantaloonsLogo,
        alt: "Pantaloons",
        className:
            "max-h-8 sm:max-h-12 max-w-[90px] sm:max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
    },
    {
        src: AcrolawnsLogo,
        alt: "Acrolawns",
        className:
            "scale-[1.75] max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
        hideOnMobile: true,
    },
    {
        src: WestsideLogo,
        alt: "Westside",
        className:
            "max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all invert brightness-200",
        hideOnMobile: true,
    },
    {
        src: RadissonLogo,
        alt: "Radisson",
        className:
            "max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
        hideOnMobile: true,
    },
    {
        src: LemonLogo,
        alt: "Lemon Tree",
        className:
            "max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
        hideOnMobile: true,
    },
    {
        src: MCLogo,
        alt: "MC",
        className:
            "max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
        hideOnMobile: true,
    },
    {
        src: RamadaLogo,
        alt: "Ramada",
        className:
            "scale-[1.75] max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
        hideOnMobile: true,
    },
    {
        src: JhaveriLogo,
        alt: "Jhaveri",
        className:
            "max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all invert brightness-200",
        hideOnMobile: true,
    },
    {
        src: InoxLogo,
        alt: "Inox",
        className:
            "max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
        hideOnMobile: true,
    },
    {
        src: KitchenSolLogo,
        alt: "Kitchen Solutions",
        className:
            "max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
        hideOnMobile: true,
    },
    {
        src: BridgeLogo,
        alt: "Bridge",
        className:
            "max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
        hideOnMobile: true,
    },
    {
        src: SarovarLogo,
        alt: "Sarovar",
        className:
            "max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
        hideOnMobile: true,
    },
    {
        src: A2Logo,
        alt: "A2",
        className:
            "max-h-12 max-w-[120px] w-auto object-contain grayscale hover:grayscale-0 transition-all",
        hideOnMobile: true,
    },
];

const TrustedBySlider: React.FC<TrustedBySliderProps> = ({
    title = "Trusted By",
    disclaimer =
    "All logos belong to their respective owners and are shown to represent the nature of our project involvement. We work for project owners and may not be appointed directly by the brands shown.",
}) => {
    const wrapperClass =
        "w-24 sm:w-32 h-12 sm:h-16 flex items-center justify-center";
    const hiddenWrapperClass = "hidden sm:flex w-32 h-16 items-center justify-center";
 
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <h1 className="text-[30px] md:text-[40px] font-bold text-green-vogue mb-8 text-center font-syne">
                    {title}
                </h1>
                <div className="relative overflow-hidden">
                    <div className="animate-scroll">
                        {[0, 1].map((loopIndex) => (
                            <div className="logo-container" key={loopIndex}>
                                {trustedLogos.map((logo, index) => (
                                    <div
                                        key={`${loopIndex}-${logo.alt}-${index}`}
                                        className={logo.hideOnMobile ? hiddenWrapperClass : wrapperClass}
                                    >
                                        <ImageWithFallbackText
                                            src={logo.src}
                                            alt={logo.alt}
                                            className={logo.className}
                                            fallbackText="Image not available"
                                        />
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="text-xs text-center text-gray-500 mt-4 max-w-4xl mx-auto italic px-4">
                <strong>Disclaimer:</strong> {disclaimer}
            </div>
        </section>
    );
};

export default TrustedBySlider;