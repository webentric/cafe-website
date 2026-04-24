// FindUs.jsx

const galleryImages = [
    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNocBtOHHzOgWJdWftSEBQ_J1VL63goJY00gTx93WiNpl1kFse8fUeWNKkW0MlC0lyEHyjLN2MKKr9wvO5ZdUhIk2UEf4iRmacdXlymaPEsldXr7_CLcKMcxXqezzreTvpurlOs35qNURAvSHnlLBm3YzkoDbnK3MTeuWVA6MzAZYEpIadAzjBs6FIZHOqrdVhhTblmd92e7bKazgETCmQWScsv8_9CegXfQbE9Qd59hiAVFH3tThUM8Ykrln-OSodDzJjq-irnFk", alt: "Food at Local Heights" },
    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiiqXrDp1IBX6CmH7ppYFRGjCMdRMrw-latpkdhFlXlQFXCwkp1tS3Yh1z4_T0BU7vnBvsHpvHqNhgJM1IU_Ykj5y-27rH4Ur6z7FoUS2OGkSRLY2T7I98Xfk9144b-owuh-Kr9N7wzmqFQp25gP-3VPLcXQ931xjDtDSXVj7A74YihbMeZU30d4yTjpj04osdh9EV7fhlQKE-l0QlWGL2SoEwzweOUkdMVMC_xHPCw6Ft0HAdMa70C4sh5jOUvz6uopxXjQeQWWM", alt: "Crowd at Local Heights" },
    { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAllglVHmzaWIMNNFAR58WL107r-KJiYPD4sBHGizk8XCmFdAC3fU9ujbr_YO1pkprtc5W0b9TCtgJ4OSiVNsZ5NjKRy44_HbVieZzQ5ZZwXMRAtUc6LZJODorSavjyrtj4QP8g3anUz3TplL4o1f3d-xS_LYLqtSTku_o_215Fz1pY8sMZLqBWfo2zS-W3k6SKyx481bB_NrrBXVo-mt1PuYOOpF-UN7R6QdnM9sqD2fGiyBtdlLzZcKdvehtyHSd7eT2wu628V4c", alt: "Rooftop view" },
];

const infoBlocks = [
    {
        label: "Address",
        lines: ["Club Road, Punjabi Bagh", "New Delhi, Delhi 110026"],
        type: "text",
    },
    {
        label: "Hours",
        lines: ["Mon – Thu: 4:00 PM – 1:00 AM", "Fri – Sun: 4:00 PM – 3:00 AM"],
        type: "text",
    },
    {
        label: "Contact",
        lines: [
            { text: "+91 98765 43210", href: "tel:+919876543210" },
            { text: "info@localheights.com", href: "mailto:info@localheights.com" },
        ],
        type: "links",
    },
];

export default function FindUs() {
    return (
        <div
            className="w-full bg-[#000000]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
        >

            {/* ─── Top Image Strip (hidden on mobile) ─── */}
            <div className="hidden md:grid grid-cols-3 px-40 gap-10 sm:gap-5 py-10">
                {galleryImages.map((img) => (
                    <div
                        key={img.src}
                        className="w-full  aspect-4/3 overflow-hidden bg-[#111111]"
                    >
                        <img
                            src={img.src}
                            alt={img.alt}
                            className="
                w-full h-full object-cover
                 
                transition-all duration-[400ms] ease-in-out
                hover:grayscale-0 hover:scale-[1.03]
              "
                            draggable={false}
                        />
                    </div>
                ))}
            </div>

            {/* ─── Main Content Area ─── */}
            <div className="w-full flex justify-center">
                <div
                    className="
            w-full max-w-[1200px]
            grid grid-cols-1 md:grid-cols-2
          "
                >

                    {/* ─── LEFT: Information Panel ─── */}
                    <div
                        className="
              bg-[#000000]
              flex flex-col gap-7
              p-[60px] lg:p-[60px] md:p-8 sm:p-[40px_24px]
            "
                    >
                        {/* Title */}
                        <h2 className="text-white text-[22px] font-semibold uppercase tracking-[0.14em]">
                            Find Us
                        </h2>

                        {/* Info Blocks */}
                        {infoBlocks.map((block) => (
                            <div key={block.label} className="flex flex-col">
                                {/* Label */}
                                <span className="text-[#D6A37C] text-[11px] font-medium uppercase tracking-[0.14em]">
                                    {block.label}
                                </span>

                                {/* Values */}
                                <div className="mt-1 flex flex-col gap-0">
                                    {block.type === "text"
                                        ? block.lines.map((line) => (
                                            <span
                                                key={line}
                                                className="text-[13px] leading-[1.6] text-white/70"
                                            >
                                                {line}
                                            </span>
                                        ))
                                        : block.lines.map((item) => (
                                            <a
                                                key={item.href}
                                                href={item.href}
                                                className="
                            text-[13px] leading-[1.6] text-white/70 w-fit
                            transition-colors duration-200
                            hover:text-[#D6A37C]
                          "
                                            >
                                                {item.text}
                                            </a>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ─── RIGHT: Map Panel ─── */}
                    <div
                        className="
              bg-[#1A1A1A]
              flex items-center justify-center
              min-h-full
              sm:h-[250px]
            "
                    >
                        {/*
              ── Google Maps Embed (Uncomment when ready) ──
              <iframe
                title="Local Heights Location"
                src="https://www.google.com/maps/embed?pb=YOUR_EMBED_ID"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(1) invert(0.85)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            */}

                        {/* Map Placeholder Icon */}
                        <svg
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M3 7L9 4L15 7L21 4V17L15 20L9 17L3 20V7Z"
                                stroke="rgba(255,255,255,0.2)"
                                strokeWidth="1.5"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M9 4V17M15 7V20"
                                stroke="rgba(255,255,255,0.2)"
                                strokeWidth="1.5"
                            />
                        </svg>
                    </div>

                </div>
            </div>

        </div>
    );
}