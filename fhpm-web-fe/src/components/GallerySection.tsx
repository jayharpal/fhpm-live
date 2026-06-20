import React, { useState } from "react";

// Import your images
import img1 from "../assets/galleryImg1.webp";
// import img2 from "../assets/galleryImg2.webp";
import img3 from "../assets/galleryImg3.webp";
import img4 from "../assets/galleryImg4.webp";
import img5 from "../assets/galleryImg5.webp";
import img6 from "../assets/galleryImg6.webp";
import img7 from "../assets/galleryImg7.webp";
// import img8 from "../assets/galleryImg8.webp";

const images = [img1, img3, img4, img5, img6, img7];

const GallerySection: React.FC = () => {
    const [selected, setSelected] = useState<number | null>(null);

    return (
        <section className="mx-auto w-full px-4 py-8 sm:py-10 md:py-20 md:px-8">

            <div className="bg-[linear-gradient(180deg,#FFFFFF_0%,#E7EFF3_30%,#E7EFF3_70%,#FFFFFF_100%)]  px-4 sm:px-8 md:px-20">

                <h2 className="text-[30px] md:text-[40px] font-bold text-[#27323c]  text-center mb-6 sm:mb-8 font-syne tracking-wide">
                    Our Team & Events Gallery
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                    {images.map((src, idx) => (
                        <div
                            key={idx}
                            className="overflow-hidden rounded-xl shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300 bg-white"
                            onClick={() => setSelected(idx)}
                        >
                            <img
                                src={src}
                                alt={`Gallery ${idx + 1}`}
                                className="w-full h-56 object-cover object-center hover:opacity-90 transition-opacity duration-200"
                                loading="lazy"
                            />
                        </div>
                    ))}
                </div>
                {/* Lightbox Modal */}
                {selected !== null && (
                    <div
                        className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 transition-all"
                        onClick={() => setSelected(null)}
                    >
                        <img
                            src={images[selected]}
                            alt={`Gallery ${selected + 1}`}
                            className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-2xl border-4 border-white"
                        />
                        <button
                            className="absolute top-8 right-8 text-white text-3xl font-bold bg-black bg-opacity-40 rounded-full px-4 py-2 hover:bg-opacity-70 transition"
                            onClick={e => {
                                e.stopPropagation();
                                setSelected(null);
                            }}
                            aria-label="Close"
                        >
                            ×
                        </button>
                    </div>
                )}
            </div>

        </section>
    );
};

export default GallerySection;
