// WeeklyLineup.jsx

const DAY_INDEX = {
    SUNDAY: 0, MONDAY: 1, TUESDAY: 2, WEDNESDAY: 3,
    THURSDAY: 4, FRIDAY: 5, SATURDAY: 6,
};

const lineup = [
    {
        id: 1,
        day: "MONDAY",
        title: "Acoustic Sessions",
        description: "Live unplugged performances by local artists.",
        time: "8:00 PM ONWARDS",
        icon: "music",
    },
    {
        id: 2,
        day: "WEDNESDAY",
        title: "Ladies Night",
        description: "Complimentary selected cocktails for ladies till 11 PM.",
        time: "9:00 PM ONWARDS",
        icon: "cocktail",
    },
    {
        id: 3,
        day: "THURSDAY",
        title: "Retro Rewind",
        description: "Classic hits from the 80s, 90s, and early 2000s.",
        time: "9:00 PM ONWARDS",
        icon: "music",
    },
    {
        id: 4,
        day: "FRIDAY",
        title: "Techno Fridays",
        description: "Industrial beats and guest DJs all night long.",
        time: "10:00 PM ONWARDS",
        icon: "music",
    },
    {
        id: 5,
        day: "SATURDAY",
        title: "Bollywood Night",
        description: "High energy commercial and Bollywood mixes. Dress to impress.",
        time: "9:00 PM ONWARDS",
        icon: "music",
    },
    {
        id: 6,
        day: "SUNDAY",
        title: "Sunday Sundowner",
        description: "Relaxed acoustic sets and premium cocktails to close the week.",
        time: "5:00 PM ONWARDS",
        icon: "cocktail",
    },
];

function MusicIcon() {
    return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 18V5l12-2v13M9 18a3 3 0 01-3 3 3 3 0 01-3-3 3 3 0 013-3 3 3 0 013 3zm12-2a3 3 0 01-3 3 3 3 0 01-3-3 3 3 0 013-3 3 3 0 013 3z" />
        </svg>
    );
}

function CocktailIcon() {
    return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 2h8l-4 7H8L4 2h4zm0 0L4 2M12 9v13M8 22h8M2 2l4.5 8" />
            <path d="M12 9l8-7M2 2l20 0" strokeWidth="0" />
            <path d="M5 2l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    );
}

export default function WeeklyLineup() {
    const todayIndex = new Date().getDay();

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
            <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-10">

                {/* ─── Section Header ─── */}
                <div
                    className="flex items-center gap-4"
                    data-aos="fade-up"
                    data-aos-duration="800"
                    data-aos-delay="100"
                >
                    <h2 className="text-white text-[22px] font-semibold uppercase tracking-[0.18em] shrink-0">
                        Weekly Lineup
                    </h2>
                    <div className="flex-1 h-px bg-white/[0.08]" />
                </div>

                {/* ─── Lineup List ─── */}
                <div className="flex flex-col">
                    {lineup.map((item, index) => {
                        const isToday = DAY_INDEX[item.day] === todayIndex;
                        return (
                            <LineupRow
                                key={item.id}
                                {...item}
                                isToday={isToday}
                                index={index}
                            />
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

function LineupRow({ day, title, description, time, icon, isToday, index }) {
    return (
        <div
            className="
                group relative
                border-b border-white/[0.08]
                px-4 sm:px-3 py-[18px]
                transition-all duration-300 ease-in-out
                hover:bg-[rgba(255,255,255,0.02)]
                cursor-default
                overflow-hidden
            "
            style={isToday ? { background: "rgba(214,163,124,0.05)" } : {}}
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay={100 + index * 80}
        >
            {/* Animated left border on hover */}
            <div
                className="
                    absolute left-0 top-0
                    w-[2px] h-0 bg-[#D6A37C]
                    group-hover:h-full
                    transition-all duration-300 ease-in-out
                "
            />

            {/* ─── Desktop Row: grid ─── */}
            <div
                className="
                    hidden sm:grid items-center gap-6
                    sm:grid-cols-[120px_1fr_auto]
                    md:grid-cols-[140px_1fr_auto]
                "
                style={{ display: "none" }}
            />

            {/* Desktop layout (md+) */}
            <div className="hidden md:grid md:grid-cols-[140px_1fr_auto] items-center gap-6">

                {/* Day */}
                <DayCell day={day} isToday={isToday} />

                {/* Event Content */}
                <EventContent title={title} description={description} icon={icon} />

                {/* Time */}
                <span className="text-[11px] tracking-[0.12em] uppercase text-white/50 whitespace-nowrap">
                    {time}
                </span>
            </div>

            {/* Mobile layout (< md) */}
            <div className="flex flex-col gap-2 md:hidden">

                {/* Day + Today tag */}
                <DayCell day={day} isToday={isToday} />

                {/* Event Content */}
                <EventContent title={title} description={description} icon={icon} />

                {/* Time — below description */}
                <span className="text-[11px] tracking-[0.12em] uppercase text-white/50 mt-1">
                    {time}
                </span>
            </div>

        </div>
    );
}

function DayCell({ day, isToday }) {
    return (
        <div className="flex items-center gap-2">
            <span className="text-[#D6A37C] text-[13px] font-semibold uppercase tracking-[0.14em]">
                {day}
            </span>
            {isToday && (
                <span
                    className="
                        text-[9px] font-semibold uppercase tracking-[0.12em]
                        text-black bg-[#D6A37C]
                        px-[7px] py-[3px]
                    "
                >
                    Today
                </span>
            )}
        </div>
    );
}

function EventContent({ title, description, icon }) {
    return (
        <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
                <span className="text-[#D6A37C]/60">
                    {icon === "music" ? <MusicIcon /> : <CocktailIcon />}
                </span>
                <h3 className="text-white text-[14px] font-semibold uppercase tracking-[0.1em] leading-[1.3]">
                    {title}
                </h3>
            </div>
            <p className="text-[13px] text-white/65 leading-[1.5]">
                {description}
            </p>
        </div>
    );
}