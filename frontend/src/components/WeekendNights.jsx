// WeekendNights.jsx
import { Link } from "react-router-dom";

const events = [
    {
        id: 1,
        date: "24",
        day: "FRI",
        title: "Techno Fridays",
        description: "Featuring DJ Shadow & local acts.",
    },
    {
        id: 2,
        date: "25",
        day: "SAT",
        title: "Bollywood Night",
        description: "The biggest desi hits all night long.",
    },
];

export default function WeekendNights() {
    return (
        <section
            className="
                w-full bg-[#000000]
                py-[100px] px-12
                sm:py-[60px] sm:px-6
                flex flex-col items-center gap-10
            "
            style={{ fontFamily: "'Montserrat', sans-serif" }}
        >

            {/* ─── Section Title ─── */}
            <h2
                className="
                    text-white font-semibold uppercase tracking-[0.14em]
                    text-[24px] text-center
                "
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="100"
            >
                Weekend Nights
            </h2>

            {/* ─── Events Container ─── */}
            <div
                className="
                    w-full max-w-[1100px]
                    flex justify-center gap-7
                    flex-col
                    lg:flex-row
                    md:flex-col md:items-center"
            >
                {events.map((event, index) => (
                    <EventCard key={event.id} {...event} index={index} />
                ))}
            </div>

        </section>
    );
}

function EventCard({ date, day, title, description, index }) {
    return (
        <div
            className="
                group
                w-full max-w-[520px]
                flex items-center gap-5
                px-[26px] py-[22px]
                sm:px-[18px] sm:py-[18px]
                bg-[#0A0A0A]
                border border-white/[0.08]
                transition-all duration-300 ease-in-out
                hover:border-[#D6A37C] hover:bg-[#0F0F0F]
                cursor-default
            "
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay={150 + index * 150}
        >

            {/* ─── Date Block ─── */}
            <div
                className="
                    flex flex-col items-center justify-center
                    min-w-[50px] sm:min-w-[40px]
                "
            >
                {/* Date Number */}
                <span className="text-[#D6A37C] text-[22px] font-semibold leading-none">
                    {date}
                </span>

                {/* Day */}
                <span
                    className="
                        mt-[2px]
                        text-[11px] font-medium tracking-[0.12em] uppercase
                        text-white/60
                    "
                >
                    {day}
                </span>
            </div>

            {/* ─── Vertical Divider ─── */}
            <div className="w-px self-stretch bg-white/[0.08] group-hover:bg-[#D6A37C]/20 transition-colors duration-300" />

            {/* ─── Content Block ─── */}
            <div className="flex flex-col">
                {/* Event Title */}
                <h3
                    className="
                        text-white text-[12px] font-semibold
                        tracking-[0.12em] uppercase
                    "
                >
                    {title}
                </h3>

                {/* Event Description */}
                <p
                    className="
                        mt-[6px]
                        text-[12px] text-white/60 leading-[1.5]
                    "
                >
                    {description}
                </p>
            </div>

        </div>
    );
}