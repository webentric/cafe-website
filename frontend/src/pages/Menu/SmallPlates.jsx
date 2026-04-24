// SmallPlates.jsx

const smallPlates = [
    {
        id: 1,
        name: "Wagyu Beef Tartare",
        price: "$32",
        description: "Quail egg, black truffle shavings, toasted brioche points.",
    },
    {
        id: 2,
        name: "Oysters on the Half Shell",
        price: "$28",
        description: "Half dozen seasonal oysters, mignonette, fresh lemon.",
    },
    {
        id: 3,
        name: "Crispy Calamari",
        price: "$24",
        description: "Squid ink aioli, fried capers, micro greens.",
    },
    {
        id: 4,
        name: "Burrata & Heirloom",
        price: "$26",
        description: "Aged balsamic glaze, basil oil, smoked sea salt.",
    },
];

export default function SmallPlates() {
    return (
        <section
            className="w-full bg-[#000000] py-20 px-12 sm:py-[60px] sm:px-6 flex flex-col gap-8"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
            <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-8">

                {/* ─── Section Header ─── */}
                <div
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay="100"
                >
                    <h2
                        className="
                            text-white font-semibold uppercase tracking-[0.14em]
                            text-[22px] sm:text-[20px]
                        "
                    >
                        Small Plates
                    </h2>
                    <div className="mt-[10px] w-full h-px bg-white/[0.08]" />
                </div>

                {/* ─── Menu Grid ─── */}
                <div
                    className="grid gap-12 grid-cols-1 md:grid-cols-2 md:gap-8"
                >
                    {smallPlates.map((item, index) => (
                        <MenuItem key={item.id} {...item} index={index} />
                    ))}
                </div>

            </div>
        </section>
    );
}

function MenuItem({ name, price, description, index }) {
    return (
        <div
            className="flex flex-col gap-[10px]"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay={150 + index * 100}
        >

            {/* Title + Price Row */}
            <div className="flex items-center justify-between gap-4">
                <h3
                    className="
                        text-white font-semibold uppercase tracking-[0.12em]
                        text-[14px] sm:text-[13px]
                        leading-[1.3]
                    "
                >
                    {name}
                </h3>
                {/* min-w prevents price drift when title wraps */}
                <span
                    className="text-[#D6A37C] text-lg font-bold text-right shrink-0"
                    style={{ minWidth: "40px" }}
                >
                    {price}
                </span>
            </div>

            {/* Divider under title */}
            <div className="w-full h-px bg-white/[0.08]" />

            {/* Description */}
            <p
                className="
                    text-[13px] sm:text-[12px]
                    leading-[1.6]
                    text-white/65
                "
            >
                {description}
            </p>

        </div>
    );
}