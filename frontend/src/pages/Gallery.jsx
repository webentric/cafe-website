// GalleryPage.jsx
import { useState, useCallback } from "react";
import img_1 from '../assets/images/gallery-1.jpg'
import img_2 from '../assets/images/gallery-2.jpg'
import img_3 from '../assets/images/gallery-3.jpg'
import img_4 from '../assets/images/gallery-4.jpg'
import img_5 from '../assets/images/gallery-5.jpg'
import img_6 from '../assets/images/gallery-6.jpg'
import img_7 from '../assets/images/gallery-7.jpg'
import img_8 from '../assets/images/gallery-8.jpg'
import img_9 from '../assets/images/gallery-9.jpg'

const CATEGORIES = ["All", "Rooftop", "Food & Drinks", "Crowd"];

const images = [
    { id: 1, src: img_1, category: "Rooftop", alt: "Rooftop view at night" },
    { id: 2, src: img_2, category: "Food & Drinks", alt: "Signature cocktail" },
    { id: 3, src: img_3, category: "Crowd", alt: "Crowd at event night" },
    { id: 4, src: img_4, category: "Food & Drinks", alt: "Plated main course" },
    { id: 5, src: img_5, category: "Rooftop", alt: "Bar setup" },
    { id: 6, src: img_6, category: "Rooftop", alt: "Rooftop cityscape" },
    { id: 7, src: img_7, category: "Crowd", alt: "DJ night crowd" },
    { id: 8, src: img_8, category: "Food & Drinks", alt: "Premium cocktails" },
    { id: 9, src: img_9, category: "Food & Drinks", alt: "Shisha setup" },
];

export default function Gallery() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [lightbox, setLightbox] = useState(null);

    const filtered = activeFilter === "All"
        ? images
        : images.filter((img) => img.category === activeFilter);

    const openLightbox = useCallback((img) => setLightbox(img), []);
    const closeLightbox = useCallback(() => setLightbox(null), []);

    return (
        <>
            <main
                className="
                    w-full bg-[#000000]
                    py-20 px-12
                    sm:py-[60px] sm:px-6
                    flex flex-col items-center gap-10
                "
                style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
                <div className="w-full max-w-[1200px] flex flex-col items-center gap-10 pt-10">

                    {/* ─── Header Block ─── */}
                    <div
                        className="flex flex-col items-center gap-[10px] text-center"
                        data-aos="fade-up"
                        data-aos-duration="800"
                        data-aos-delay="100"
                    >
                        <h1 className="text-white text-[22px] font-semibold uppercase tracking-[0.14em]">
                            The Gallery
                        </h1>
                        <p className="text-[13px] text-white/60">
                            A glimpse into Punjabi Bagh&apos;s premier rooftop experience.
                        </p>

                        {/* ─── Filter Tabs ─── */}
                        <div className="flex items-center gap-5 mt-[10px] flex-wrap justify-center">
                            {CATEGORIES.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveFilter(cat)}
                                    className={`
                                        text-[11px] font-medium uppercase tracking-[0.14em]
                                        transition-colors duration-[250ms] ease-in-out
                                        cursor-pointer bg-transparent border-none outline-none
                                        ${activeFilter === cat
                                            ? "text-[#D6A37C]"
                                            : "text-white/50 hover:text-white"
                                        }
                                    `}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* ─── Image Grid ─── */}
                    <div
                        className="
                            w-full grid gap-6
                            grid-cols-1
                            md:grid-cols-2
                            lg:grid-cols-3
                        "
                    >
                        {filtered.map((img, index) => (
                            <GalleryCard
                                key={img.id}
                                {...img}
                                index={index}
                                onClick={() => openLightbox(img)}
                            />
                        ))}
                    </div>

                </div>
            </main>

            {/* ─── Lightbox ─── */}
            {lightbox && (
                <Lightbox
                    src={lightbox.src}
                    alt={lightbox.alt}
                    onClose={closeLightbox}
                    images={filtered}
                    current={lightbox}
                    onNavigate={setLightbox}
                />
            )}
        </>
    );
}

// ─── GALLERY CARD ───────────────────────────────────────
function GalleryCard({ src, alt, onClick, index }) {
    return (
        <div
            className="
                group relative overflow-hidden bg-[#0A0A0A]
                aspect-square cursor-pointer
            "
            onClick={onClick}
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay={100 + index * 80}
        >
            {/* Image with lazy loading */}
            <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="
                    absolute inset-0 w-full h-full object-cover object-center
                    transition-all duration-[400ms] ease-in-out
                    group-hover:grayscale-0 group-hover:scale-[1.05]
                "
                draggable={false}
            />

            {/* Hover overlay */}
            <div
                className="
                    absolute inset-0
                    bg-black/0 group-hover:bg-black/20
                    transition-all duration-300 ease-in-out
                    pointer-events-none
                "
            />

            {/* View icon — appears on hover */}
            <div
                className="
                    absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                    flex items-center gap-[6px]
                    text-[11px] font-semibold uppercase tracking-[0.14em] text-white
                    opacity-0 group-hover:opacity-100
                    transition-opacity duration-300 ease-in-out
                    pointer-events-none
                "
            >
                <span>View</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                </svg>
            </div>
        </div>
    );
}

// ─── LIGHTBOX ───────────────────────────────────────────
function Lightbox({ src, alt, onClose, images, current, onNavigate }) {
    const currentIndex = images.findIndex((img) => img.id === current.id);

    const goPrev = (e) => {
        e.stopPropagation();
        const prev = images[(currentIndex - 1 + images.length) % images.length];
        onNavigate(prev);
    };

    const goNext = (e) => {
        e.stopPropagation();
        const next = images[(currentIndex + 1) % images.length];
        onNavigate(next);
    };

    const handleKey = (e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "ArrowLeft") goPrev(e);
        if (e.key === "ArrowRight") goNext(e);
    };

    return (
        <div
            className="
                fixed inset-0 z-[9999]
                bg-black/95
                flex items-center justify-center
            "
            onClick={onClose}
            onKeyDown={handleKey}
            tabIndex={0}
            style={{ outline: "none" }}
            autoFocus
        >

            {/* Close Button */}
            <button
                onClick={onClose}
                className="
                    absolute top-5 right-5 z-10
                    text-white/60 hover:text-white
                    text-[11px] uppercase tracking-[0.14em]
                    flex items-center gap-2
                    transition-colors duration-200
                    bg-transparent border-none cursor-pointer
                "
                style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M18 6L6 18M6 6l12 12" />
                </svg>
                Close
            </button>

            {/* Prev Button */}
            <button
                onClick={goPrev}
                className="
                    absolute left-5 top-1/2 -translate-y-1/2 z-10
                    w-10 h-10 flex items-center justify-center
                    border border-white/20 text-white/60
                    hover:border-[#D6A37C] hover:text-[#D6A37C]
                    transition-all duration-200
                    bg-transparent cursor-pointer
                "
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M15 18l-6-6 6-6" />
                </svg>
            </button>

            {/* Image */}
            <div
                className="relative max-w-[90vw] max-h-[85vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <img
                    src={src}
                    alt={alt}
                    className="max-w-[90vw] max-h-[85vh] object-contain"
                    draggable={false}
                />
                {/* Counter */}
                <div
                    className="
                        absolute bottom-3 right-3
                        text-[10px] uppercase tracking-[0.12em] text-white/40
                    "
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                    {currentIndex + 1} / {images.length}
                </div>
            </div>

            {/* Next Button */}
            <button
                onClick={goNext}
                className="
                    absolute right-5 top-1/2 -translate-y-1/2 z-10
                    w-10 h-10 flex items-center justify-center
                    border border-white/20 text-white/60
                    hover:border-[#D6A37C] hover:text-[#D6A37C]
                    transition-all duration-200
                    bg-transparent cursor-pointer
                "
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M9 18l6-6-6-6" />
                </svg>
            </button>

        </div>
    );
}