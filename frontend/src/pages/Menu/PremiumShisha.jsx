// PremiumShisha.jsx

const shishaItems = [
    { id: 1, name: "Noir Signature Mix", price: "$55" },
    { id: 2, name: "Double Apple Mint", price: "$45" },
    { id: 3, name: "Blueberry Muffin", price: "$45" },
    { id: 4, name: "Iced Watermelon", price: "$45" },
];

function ShishaIcon() {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#D6A37C"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
        >
            <path d="M5 8c0-2 2-4 4-4s4 2 4 4-2 3-4 3H3" />
            <path d="M3 12h14c2 0 4-1 4-3" />
            <path d="M3 16h10c2 0 3 1 3 2s-1 2-3 2H5" />
        </svg>
    );
}

export default function PremiumShisha() {
    return (
        <section
            className="
                w-full bg-[#000000]
                py-[60px] px-12
                sm:py-[40px] sm:px-6
                flex justify-center
            "
            style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
            {/* ─── Inner Box ─── */}
            <div
                className="
                    w-full max-w-[1200px]
                    bg-[#0A0A0A] border border-white/[0.08]
                    p-8 sm:p-6
                    flex flex-col gap-7
                "
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="100"
            >

                {/* ─── Header Row ─── */}
                <div className="flex items-start justify-between gap-4">

                    {/* Left: Title + Subtitle + Tag */}
                    <div className="flex flex-col gap-[6px]">

                        {/* Premium Selection Tag */}
                        <span
                            className="
                                w-fit mb-1
                                text-[10px] font-semibold uppercase tracking-[0.16em]
                                text-[#D6A37C] border border-[#D6A37C]/40
                                px-[10px] py-[4px]
                            "
                        >
                            Premium Selection
                        </span>

                        {/* Title */}
                        <h2 className="text-white text-[20px] font-semibold uppercase tracking-[0.14em]">
                            Premium Shisha
                        </h2>

                        {/* Subtitle */}
                        <p className="text-[13px] text-white/60 mt-[2px]">
                            Curated flavors for the discerning palate.
                        </p>
                    </div>

                    {/* Right: Icon */}
                    <div className="shrink-0 mt-1">
                        <ShishaIcon />
                    </div>
                </div>

                {/* ─── Divider ─── */}
                <div className="w-full h-px bg-white/[0.08]" />

                {/* ─── Items Grid ─── */}
                <div
                    className="
                        grid gap-6 gap-x-10
                        grid-cols-1
                        md:grid-cols-2
                    "
                >
                    {shishaItems.map((item, index) => (
                        <ShishaItem key={item.id} {...item} index={index} />
                    ))}
                </div>

            </div>
        </section>
    );
}

function ShishaItem({ name, price, index }) {
    return (
        <div
            className="group flex flex-col gap-2 cursor-default"
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay={200 + index * 100}
        >

            {/* Name + Price Row */}
            <div className="flex items-center justify-between gap-3">
                <span
                    className="
                        text-[13px] font-semibold uppercase tracking-[0.12em]
                        text-white transition-colors duration-250 ease-in-out
                        group-hover:text-[#D6A37C]
                    "
                >
                    {name}
                </span>
                <span
                    className="text-[#D6A37C] text-[13px] font-medium shrink-0"
                    style={{ minWidth: "36px", textAlign: "right" }}
                >
                    {price}
                </span>
            </div>

            {/* Animated Underline Divider */}
            <div className="relative w-full h-px bg-white/[0.06] overflow-hidden">
                <div
                    className="
                        absolute top-0 left-0 h-full bg-[#D6A37C]/50
                        w-0 group-hover:w-full
                        transition-all duration-500 ease-in-out
                    "
                />
            </div>

        </div>
    );
}