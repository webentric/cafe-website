// SignatureCocktails.jsx

const cocktails = [
    {
        id: 1,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8p3DcTkDYf5iaKzv5lpld6080s5davDztu5NSiGM5x6sz9380RjmXgGEpAyBFmncPAKySSoDp20aVE0KVR7oYkWHGVHbhigeq3mAH8WhfPOiKLKfgBYcgLRBVZMngkoU8mg1iU-gsf2aHeOGCTgTFrX6jpzxZLEFzWUshR4Hdl2eV4DWQTMWt8-W1tRogak9OPXxvedFeazcsAg-YeNeagjv8KtcIcnE6gAoBXzTZDQbmmAHh6r3W4rY-XLMdrQzKSe0DgalCNdw",
        title: "Midnight Smoke",
        price: "$24",
        description: "Mezcal, activated charcoal, agave, orange bitters, hickory smoke.",
    },
    {
        id: 2,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_ynp8GnLKM5Yvm7W1sClqY-BkHQHniKPxU3OmiV9cIL3Kejz3jAZ2-SB_zUaFMz492udiAsha8IeBiNUX-GaYK6Z3xnUw10eQ5YlUGqIQg0vsLNs95aRTXTrAREVfCNzNkv2TzoGI-TmuITzw9-A79fa8bGQB3ujCGd_Wc6tz-X5m9Ldkwb-EC1Fx4lpSGkxX3K_t17jFh9OE1Bbvz8p9AGJRHZThz1tT_V-zlFYQ6QIiQ9wfo_R3yJhi5DV71KeS6HSjnSTxFmk",
        title: "Velvet Velvet",
        price: "$22",
        description: "Premium Vodka, pomegranate liqueur, fresh lime, dark cherry garnish.",
    },
    {
        id: 3,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDesV8cXyPcsiixDxDsmq-BF-IQhOQPMxauVCpJmwLhhdYk4LL5Wla0sfx8BwNIJZD4UT1OgRjZ8_OxUHxAmG8C5Dawj2fcaPgGhrniTyUyXeYNNLO3lX_ovq1Khm2WHOVevZk47CakWIt_7waYukB145iv-UqYY1IH5OSm8q_5B2tlHLLppWkS3IbJfSbZRuvZZwON5EvSsdnS2my0luJk3MYSnwD4Bn49tuXCBXgGL3bieUd_4Jdffy2SIk2PPUNxQPDgqdwpKlM",
        title: "The Gilded Lily",
        price: "$28",
        description: "Gin, dry vermouth, elderflower, edible 24k gold flakes.",
    },
];

export default function Cocktails() {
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
            <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-8 pt-10">

                {/* ─── Section Header ─── */}
                <div
                    className="flex flex-col gap-3"
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay="100"
                >
                    <h2 className="text-white text-[24px] font-semibold uppercase tracking-[0.14em]">
                        Signature Cocktails
                    </h2>
                    {/* Divider */}
                    <div className="w-full h-px bg-white/[0.08]" />
                </div>

                {/* ─── Cards Grid ─── */}
                <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {cocktails.map((item, index) => (
                        <CocktailCard key={item.id} {...item} index={index} />
                    ))}
                </div>

            </div>
        </section>
    );
}

function CocktailCard({ image, title, price, description, index }) {
    return (
        <div
            className="
                group flex flex-col justify-between bg-[#0A0A0A] border border-white/[0.08] overflow-hidden aspect-square
                transition-all duration-300 ease-in-out
                hover:-translate-y-1
                hover:border-[#D6A37C]/60
            "
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay={150 + index * 120}
        >
            {/* ─── Image ─── */}
            <div
                className="
                    w-full overflow-hidden bg-[#111111]
                    h-70
                "
            >
                <img
                    src={image}
                    alt={title}
                    className="
                        w-full h-full object-cover object-center
                        transition-transform duration-[400ms] ease-in-out
                        group-hover:scale-[1.05]
                    "
                    draggable={false}
                />
            </div>

            {/* ─── Content Block ─── */}
            <div className="p-[18px] flex flex-col">

                {/* Title + Price Row */}
                <div className="flex items-center justify-between gap-3">
                    <h3
                        className="
                            text-white text-[14px] font-semibold
                            uppercase tracking-[0.12em] leading-[1.3]
                        "
                    >
                        {title}
                    </h3>
                    <span className="text-[#D6A37C] text-[13px] font-medium shrink-0">
                        {price}
                    </span>
                </div>

                {/* Description */}
                <p
                    className="
                        mt-[10px]
                        text-[13px] leading-[1.6]
                        text-white/65
                    "
                >
                    {description}
                </p>

            </div>
        </div>
    );
}