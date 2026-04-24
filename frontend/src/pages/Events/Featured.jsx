// FeaturedEvents.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

const events = [
    {
        id: 1,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDocyYWzacFsaf3x_9QcWOh8yxR3qBwJHUR6iU3de4jpg8naDrg8zrx88zjMHEAaj-J3Z8lw-gFIkw0a_CQbCTokc7gvLz63d5lS2W6wUnjTss6ywslxKxGfn5196sz7SPurLFsdmJunwLI6hlRu31dRrx8hNr5Bbuo-4xycmcduJm_8II8CFPTrGY_Ge1YjTqb5tAROXsbRzdzaVTB_DxBz1oXHqZanZeJpBYtsEt8-egCyLH4nEDzQFWx_8DFNdnZIZvuOmbyIS8",
        date: "FRI, OCT 27",
        time: "9PM",
        title: "Techno Fridays",
        description: "Deep beats and industrial rhythms featuring guest DJ Kratos.",
        limited: true,
        href: "/reserve?event=techno-fridays",
    },
    {
        id: 2,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZhTJLXczVcf7LUgRfHOzGj3KOXg7EhqX-Qyh8n4vLISvCBExV-jg8Ia4onGQamqARo5p1iaTn1M5GH3PDWMFZVKoF9aoCjDUHNsUW7Wm3gbp-Z1_AoA_0mmPniREetGFrUeBmjJbRdpHcXhXVeL0AqfLdSOKDk9y3JgQ0VcXbYbL3Pfi5d1rdPDSLqe8GS1pRKSGnyoaASfUwPBsGofNk1MfbBcEcXW_6fl6BomS3EC_sAWcjgX2nJySHzRgg38aZUFdfgiEr8z0",
        date: "SAT, OCT 28",
        time: "8PM",
        title: "Bollywood Night",
        description: "High energy commercial and Bollywood mixes. Dress to impress.",
        limited: true,
        href: "/reserve?event=bollywood-night",
    },
    {
        id: 3,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYQTI-2LsfC6RKfWH_LKKWKEP5I3ntc0KqWaAxwyd5h06UHPyBymbFJvugUXBxjT9hyNB8EaMDgpFZlx3L8PUmEFFGDRV38ijDESdpZkPNMAiQMdHPPBRY1hs3aKjNzt1tMj-v2ST98v6b6Tp6a1BrOsBq3T-XssOPt6oYQ_cMis3GaH2vbnyYqR3CzXtiACztWpLXVCdjxfhoWaf7cRtndYbAqCCXM8kcV0NgZINPugSXbjgCt5z8uuG20zBf6OpJb0rU4xyuJfI",
        date: "SUN, OCT 29",
        time: "5PM",
        title: "Sunday Sundowner",
        description: "Relaxed acoustic sets and premium cocktails to end the weekend.",
        limited: false,
        href: "/reserve?event=sunday-sundowner",
    },
];

export default function Featured() {
    return (
        <section
            className="
                w-full bg-[#000000]
                py-20 px-12
                sm:py-[60px] sm:px-6
                flex flex-col gap-10
            "
            style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
            <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-10 pt-10">

                {/* ─── Section Header with inline divider ─── */}
                <div
                    className="flex items-center gap-4"
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay="100"
                >
                    <h2 className="text-white text-[22px] font-semibold uppercase tracking-[0.18em] shrink-0">
                        Featured
                    </h2>
                    <div className="flex-1 h-px bg-white/[0.08]" />
                </div>

                {/* ─── Cards Grid ─── */}
                <div
                    className="
                        grid gap-7
                        grid-cols-1
                        md:grid-cols-2
                        lg:grid-cols-3
                    "
                >
                    {events.map((event, index) => (
                        <EventCard key={event.id} {...event} index={index} />
                    ))}
                </div>

            </div>
        </section>
    );
}

function EventCard({ image, date, time, title, description, limited, href, index }) {
    const [pressed, setPressed] = useState(false);

    return (
        <div
            className="
                group flex flex-col
                bg-[#0A0A0A] border border-white/[0.08]
                overflow-hidden
                transition-all duration-300 ease-in-out
                hover:-translate-y-[6px]
                hover:border-[#D6A37C]/60
                hover:bg-[#0F0F0F] aspect-3/4
            "
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay={150 + index * 120}
        >

            {/* ─── Image Section ─── */}
            <div className="relative overflow-hidden bg-[#111]">
                <img
                    src={image}
                    alt={title}
                    className="
                        w-full aspect-square object-cover
                        transition-all duration-[400ms] ease-in-out
                        group-hover:scale-[1.05]
                    "
                    draggable={false}
                />

                {/* Hover Overlay */}
                <div
                    className="
                        absolute inset-0
                        bg-black/0 group-hover:bg-black/30
                        transition-all duration-300 ease-in-out
                        pointer-events-none
                    "
                />

                {/* Date + Time Badge */}
                <div className="absolute top-3 right-3 z-10">
                    <span
                        className="
                            block
                            text-[11px] font-semibold tracking-[0.1em] uppercase
                            text-black bg-[#D6A37C]
                            px-[10px] py-[6px]
                        "
                    >
                        {date} • {time}
                    </span>
                </div>

                {/* Limited Seats Tag (top-left) */}
                {limited && (
                    <div className="absolute top-3 left-3 z-10">
                        <span
                            className="
                                flex items-center gap-1
                                text-[10px] font-semibold tracking-[0.1em] uppercase
                                text-white bg-black/70 border border-white/20
                                px-[8px] py-[5px]
                            "
                        >
                            <span className="w-[5px] h-[5px] bg-[#D6A37C] inline-block animate-pulse" />
                            Limited Seats
                        </span>
                    </div>
                )}
            </div>

            {/* ─── Content Block ─── */}
            <div className="p-[18px] flex flex-col gap-[10px] flex-1">

                {/* Event Title */}
                <h3 className="text-white text-[14px] font-semibold uppercase tracking-[0.14em] leading-[1.3]">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-[13px] text-white/65 leading-[1.6] flex-1">
                    {description}
                </p>

                {/* CTA Button */}
                <Link
                    to={href}
                    onMouseDown={() => setPressed(true)}
                    onMouseUp={() => setPressed(false)}
                    onMouseLeave={() => setPressed(false)}
                    className="
                        mt-[10px]
                        flex items-center justify-center
                        h-[42px]
                        border border-white/40
                        bg-transparent text-white
                        text-[12px] font-medium tracking-[0.12em] uppercase
                        transition-all duration-200 ease-in-out
                        hover:border-[#D6A37C] hover:text-[#D6A37C]
                    "
                    style={{
                        transform: pressed ? "scale(0.97)" : "scale(1)",
                        transition: pressed
                            ? "transform 0.08s ease"
                            : "transform 0.15s ease, border-color 0.2s ease, color 0.2s ease",
                    }}
                >
                    Book Now
                </Link>

            </div>
        </div>
    );
}