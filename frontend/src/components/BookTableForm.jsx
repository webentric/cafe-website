// BookTable.jsx
import { useState } from "react";

const WHATSAPP_NUMBER = "919XXXXXXXXX";

export default function BookTableForm() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        date: "",
        time: "",
        guests: "",
    });

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Reservation submitted:", form);
    };

    const handleWhatsApp = () => {
        const msg = `Hi! I'd like to book a table.\nName: ${form.name || "—"}\nPhone: ${form.phone || "—"}\nDate: ${form.date || "—"}\nTime: ${form.time || "—"}\nGuests: ${form.guests || "—"}`;
        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
            "_blank"
        );
    };

    return (
        <section
            className="w-full bg-[#000000] py-5 px-12 md:px-6 sm:py-[60px] sm:px-6 flex justify-center"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
            <div
                className="
                    w-full max-w-[1200px]
                    flex items-center justify-around gap-20
                    lg:flex-row lg:items-center
                    flex-col md:gap-12
                "
            >

                {/* ─── LEFT: Content Block ─── */}
                <div
                    className="flex flex-col gap-[18px] max-w-[500px] md:max-w-full"
                    data-aos="fade-right"
                    data-aos-duration="900"
                    data-aos-delay="100"
                >

                    {/* Heading */}
                    <h2
                        className="text-white font-semibold uppercase tracking-[0.12em]"
                        style={{ fontSize: "clamp(22px, 2.5vw, 26px)" }}
                    >
                        Book Your Table
                    </h2>

                    {/* Description */}
                    <p className="text-[14px] leading-[1.6] text-white/70 max-w-[420px]">
                        Tables fill up fast on weekends. Reserve your spot now to guarantee
                        entry and secure the best seating.
                    </p>

                    {/* Highlight Line */}
                    <div className="flex items-center gap-[10px] mt-[10px]">
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="#D6A37C"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                        </svg>
                        <span className="text-[#D6A37C] text-[12px] font-medium tracking-[0.12em] uppercase">
                            Fast Booking Process
                        </span>
                    </div>
                </div>

                {/* ─── RIGHT: Booking Form ─── */}
                <form
                    onSubmit={handleSubmit}
                    className="
                        w-[120%] md:w-[100%] lg:w-100
                        flex flex-col gap-4
                        bg-[#0A0A0A]
                        border border-white/30
                        p-5 sm:p-5
                    "
                    data-aos="fade-left"
                    data-aos-duration="900"
                    data-aos-delay="200"
                >

                    {/* Full Name */}
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="
                            w-full h-[44px] px-3
                            bg-[#000000] border border-white/[0.08]
                            text-white text-[12px] placeholder-white/30
                            outline-none
                            transition-colors duration-200
                            focus:border-[#D6A37C]
                        "
                    />

                    {/* Phone Number */}
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                        inputMode="numeric"
                        pattern="[0-9+\-\s]*"
                        required
                        className="
                            w-full h-[44px] px-3
                            bg-[#000000] border border-white/[0.08]
                            text-white text-[12px] placeholder-white/30
                            outline-none
                            transition-colors duration-200
                            focus:border-[#D6A37C]
                        "
                    />

                    {/* Date & Time Row */}
                    <div className="flex gap-3 xs:flex-col">
                        {/* Date */}
                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            required
                            className="
                                w-1/2 xs:w-full h-[44px] px-3
                                bg-[#000000] border border-white/[0.08]
                                text-white/60 text-[12px]
                                outline-none
                                transition-colors duration-200
                                focus:border-[#D6A37C]
                                [color-scheme:dark]
                            "
                        />

                        {/* Time */}
                        <input
                            type="time"
                            name="time"
                            value={form.time}
                            onChange={handleChange}
                            required
                            className="
                                w-1/2 xs:w-full h-[44px] px-3
                                bg-[#000000] border border-white/[0.08]
                                text-white/60 text-[12px]
                                outline-none
                                transition-colors duration-200
                                focus:border-[#D6A37C]
                                [color-scheme:dark]
                            "
                        />
                    </div>

                    {/* Guests Dropdown */}
                    <div className="relative">
                        <select
                            name="guests"
                            value={form.guests}
                            onChange={handleChange}
                            required
                            className="
                                w-full h-[44px] px-3
                                bg-[#000000] border border-white/[0.08]
                                text-[12px]
                                outline-none appearance-none cursor-pointer
                                transition-colors duration-200
                                focus:border-[#D6A37C]
                                [color-scheme:dark]
                            "
                            style={{ color: form.guests ? "#ffffff" : "rgba(255,255,255,0.3)" }}
                        >
                            <option value="" disabled hidden>Guests</option>
                            <option value="1">1 Guest</option>
                            <option value="2">2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                            <option value="5">5 Guests</option>
                            <option value="6+">6+ Guests</option>
                        </select>
                        {/* Custom chevron */}
                        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M2 4L6 8L10 4" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                            </svg>
                        </div>
                    </div>

                    {/* Primary CTA — Reserve Now */}
                    <button
                        type="submit"
                        className="
                            w-full h-[44px]
                            bg-[#D6A37C] hover:bg-[#c8926a]
                            text-black text-[12px] font-semibold tracking-[0.12em] uppercase
                            border-none cursor-pointer
                            transition-colors duration-300 ease-in-out
                        "
                    >
                        Reserve Now
                    </button>

                    {/* Secondary CTA — WhatsApp */}
                    <button
                        type="button"
                        onClick={handleWhatsApp}
                        className="
                            w-full h-[44px]
                            bg-transparent
                            border border-white/40
                            text-white text-[12px] font-medium tracking-[0.12em] uppercase
                            cursor-pointer
                            transition-all duration-300 ease-in-out
                            hover:border-[#D6A37C] hover:text-[#D6A37C]
                            flex items-center justify-center gap-[10px]
                        "
                    >
                        {/* WhatsApp Icon */}
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        WhatsApp Booking
                    </button>
                </form>

            </div>
        </section>
    );
}