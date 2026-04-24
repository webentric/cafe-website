// MainCourse.jsx

const featured = {
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC29p4QH7eWkyy5ldbCUAv9CSN9DcA8tml6mVADb98rs8A7P61q_Wn2G8EnfE8rpYEb5eFBpm--IVhnIR1JH4dOYPOuyh-ZIFjgNOv1PwQ8OXNyfCfHGjWRfBo_O5VgSKGzd49orojljgrQg6gBbfw0f6x22ZzD6dvdmlL0Za81IFdYr6yz5mZuvAH_wpg0njMTiken6k3fXSKd1pUtYWxLjpiGxwg7nlQ7Rj8lDalKzUHpZ1Ge8u8cAzST464_3YCacmAEyheJoAA",
    tag: "Chef's Special",
    title: "32oz Dry-Aged Tomahawk",
    description: "Bone-in ribeye, smoked garlic butter, charred asparagus.",
    price: "$145",
};

const sideDishes = [
    {
        id: 1,
        title: "Pan-Seared Sea Bass",
        description: "Saffron risotto, blistered cherry tomatoes, lemon beurre blanc.",
        price: "$48",
    },
    {
        id: 2,
        title: "Truffle Mushroom Risotto",
        description: "Wild forest mushrooms, parmesan crisp, shaved black truffle.",
        price: "$38",
    },
];

export default function MainCourse() {
    return (
        <section
            className="
                w-full bg-[#000000]
                py-20 px-12
                sm:py-[60px] sm:px-6
                flex flex-col gap-8
            "
            style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
            <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-8">

                {/* ─── Section Header ─── */}
                <div
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay="100"
                >
                    <h2 className="text-white text-[22px] sm:text-[20px] font-semibold uppercase tracking-[0.14em]">
                        Main Course
                    </h2>
                    <div className="mt-[10px] w-full h-px bg-white/[0.08]" />
                </div>

                {/* ─── Feature Layout ─── */}
                <div
                    className="grid gap-6 grid-cols-1 md:grid-cols-[2fr_1fr]
                        md:grid-cols-1
                    "
                >

                    {/* ─── LEFT: Hero Featured Dish ─── */}
                    <div
                        className="group relative overflow-hidden bg-[#0A0A0A] border border-white/[0.08] aspect-square"
                        data-aos="fade-right"
                        data-aos-duration="900"
                        data-aos-delay="200"
                    >
                        {/* Background Image with subtle zoom on hover */}
                        <img
                            src={featured.image}
                            alt={featured.title}
                            className="
                                absolute inset-0 w-full h-full object-cover
                                transition-transform duration-700 ease-in-out
                                group-hover:scale-[1.02]
                            "
                            draggable={false}
                        />

                        {/* Overlay Gradient */}
                        <div
                            className="absolute inset-0"
                            style={{
                                background:
                                    "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
                            }}
                        />

                        {/* ── Chef's Special Tag (top-left) ── */}
                        <div className="absolute top-4 left-4 z-10">
                            <span
                                className="
                                    flex items-center gap-[6px]
                                    text-[10px] font-semibold uppercase tracking-[0.14em]
                                    text-black bg-[#D6A37C]
                                    px-3 py-[5px]
                                "
                            >
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.5 7 4 10.5 4 14a8 8 0 0016 0c0-4.5-3.5-8.5-8-12zm0 18a6 6 0 01-6-6c0-2.5 1.5-5 4-8 1 2 2.5 3.5 4 4.5C15.5 11 17 13 17 16a6 6 0 01-5 5.9V18c1-.3 2-1.5 2-3s-1-3-2-4c-1 1.5-2 3-2 4s.7 2.2 2 2.8V20a6 6 0 01-1 .0z" />
                                </svg>
                                Chef&apos;s Special
                            </span>
                        </div>

                        {/* Content Overlay */}
                        <div className="absolute bottom-5 left-5 right-5 z-10 max-w-[70%]">
                            <h3
                                className="
                                    text-white font-bold uppercase tracking-[0.08em]
                                    text-[20px] sm:text-[16px]
                                    leading-[1.2]
                                "
                            >
                                {featured.title}
                            </h3>
                            <p className="mt-[6px] text-[13px] sm:text-[12px] text-white/75 leading-[1.5]">
                                {featured.description}
                            </p>
                            <p className="mt-[10px] text-[#D6A37C] text-[14px] font-semibold">
                                {featured.price}
                            </p>
                        </div>
                    </div>

                    {/* ─── RIGHT: Supporting Dish Cards ─── */}
                    <div className="flex flex-col gap-5">
                        {sideDishes.map((dish, index) => (
                            <SideDishCard key={dish.id} {...dish} index={index} />
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}

function SideDishCard({ title, description, price, index }) {
    return (
        <div
            className="
                flex flex-col flex-1
                p-[18px] gap-[10px]
                bg-[#0A0A0A] border border-white/[0.08]
                transition-all duration-300 ease-in-out
                hover:border-[#D6A37C]/60 hover:bg-[#0F0F0F]
            "
            data-aos="fade-left"
            data-aos-duration="800"
            data-aos-delay={200 + index * 150}
        >
            {/* Dish Name */}
            <h3 className="text-white text-[13px] font-semibold uppercase tracking-[0.12em] leading-[1.3]">
                {title}
            </h3>

            {/* Description */}
            <p className="text-[12px] text-white/65 leading-[1.5]">
                {description}
            </p>

            {/* Price — pushed to bottom */}
            <p className="text-[#D6A37C] text-[13px] font-medium mt-auto pt-1">
                {price}
            </p>
        </div>
    );
}