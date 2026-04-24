// Testimonials.jsx

const testimonials = [
    {
        id: 1,
        stars: 5,
        quote:
            "Best rooftop party in West Delhi. The vibe is unmatched and the hookahs are premium. Highly recommend booking a VIP table.",
        author: "Rahul S.",
    },
    {
        id: 2,
        stars: 5,
        quote:
            "Food is surprisingly good for a club. Great music, packed crowd on Saturdays.",
        author: "Priya M.",
    },
    {
        id: 3,
        stars: 5,
        quote:
            "Incredible ambiance, attentive staff, and the cocktails are absolutely next level. Local Heights is our go-to every weekend.",
        author: "Arjun K.",
    },
];

export default function Testimonials() {
    return (
        <section
            className="
                w-full bg-[#000000]
                py-[100px] px-12
                sm:py-[60px] sm:px-6
                flex flex-col items-center gap-[60px] md:gap-12
            "
            style={{ fontFamily: "'Montserrat', sans-serif" }}
        >

            {/* ─── Section Title ─── */}
            <h2
                className="
                    text-white font-semibold uppercase tracking-[0.14em] text-center
                    text-[24px] sm:text-[20px]
                "
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="100"
            >
                What They Say
            </h2>

            {/* ─── Testimonials Container ─── */}
            <div
                className="
                    w-full max-w-[800px] md:max-w-[90%]
                    flex flex-col gap-0
                "
            >
                {testimonials.map((t, index) => (
                    <div key={t.id}>

                        {/* ─── Single Testimonial Block ─── */}
                        <div
                            className="flex flex-col items-center py-[60px] md:py-12"
                            data-aos="fade-up"
                            data-aos-duration="800"
                            data-aos-delay={150 + index * 150}
                        >

                            {/* Stars */}
                            <div
                                className="text-[#D6A37C] text-[14px] tracking-[4px] text-center select-none"
                                aria-label={`${t.stars} out of 5 stars`}
                            >
                                {"★".repeat(t.stars)}
                            </div>

                            {/* Quote */}
                            <p
                                className="
                                    mt-[14px]
                                    text-[14px] sm:text-[13px]
                                    leading-[1.7] sm:leading-[1.6]
                                    text-white/75
                                    text-center italic
                                    max-w-[700px]
                                "
                            >
                                &ldquo;{t.quote}&rdquo;
                            </p>

                            {/* Author */}
                            <p
                                className="
                                    mt-3
                                    text-[#D6A37C] text-[12px]
                                    font-medium tracking-[0.12em] uppercase
                                    text-center
                                "
                            >
                                — {t.author}
                            </p>
                        </div>

                        {/* ─── Divider (not after last item) ─── */}
                        {index < testimonials.length - 1 && (
                            <div className="w-full h-px bg-white/[0.08]" />
                        )}

                    </div>
                ))}
            </div>

        </section>
    );
}