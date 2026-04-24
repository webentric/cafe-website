// BookTablePage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const WHATSAPP_NUMBER = "919XXXXXXXXX";

const inputClass = `
  w-full h-[44px] px-3
  bg-[#000000] border border-white/[0.08]
  text-white text-[12px] placeholder-white/30
  outline-none
  transition-colors duration-200
  focus:border-[#D6A37C]
  [color-scheme:dark]
`;

export default function Contact() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "", phone: "", guests: "", date: "", time: "", special: "",
    });

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate("/reservation-confirmed", { state: form });
    };

    const handleWhatsApp = () => {
        const msg =
            `Hi! I'd like to book a table.\n` +
            `Name: ${form.name || "—"}\nPhone: ${form.phone || "—"}\n` +
            `Guests: ${form.guests || "—"}\nDate: ${form.date || "—"}\n` +
            `Time: ${form.time || "—"}\nSpecial Requests: ${form.special || "None"}`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    };

    return (
        <div
            className="w-full min-h-screen bg-[#000000] flex flex-col pt-18"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
        >

            {/* ─── Hero Banner ─── */}
            <div className="relative w-full h-[220px] sm:h-[180px] overflow-hidden flex items-center justify-center">
                <img
                    src='https://lh3.googleusercontent.com/aida-public/AB6AXuA15_eGLkhagq5Ck43F96Sr-W5ogG_ni5yB8YwJfrdb2kmRG-ZUR_Dshp3KpHy5Iny_r3-YBLr5NemZrJwZjodlSfACgdmNvS7fiIH9s2WRmViUGvkABtFCTXPyztgJVRCXQyC0uMRxrJhzutVPJLwg_SjJRPBzUIHpOHSdetDRTt1fqoMbgkf7MRzBFDh9g6PmynNJZ02jL0dzf4eQAy9C_LYjVpppz__U3U7MtPcXimL_EtwY4AljOVjWuD8pmiaRipHpF6CBCC8'
                    alt="Reserve at Local Heights"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    draggable={false}
                />
                <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.75))" }}
                />
                <div className="relative z-10 flex flex-col items-center gap-3 text-center px-6">
                    <h1 className="text-white text-[28px] sm:text-[22px] font-bold uppercase tracking-[0.12em]">
                        Book Your Table
                    </h1>
                    <p className="text-[13px] text-white/65 max-w-[420px] leading-[1.6]">
                        Limited seating on weekends. Reserve now to guarantee your experience at the height of local nightlife.
                    </p>
                </div>
            </div>

            {/* ─── Main Section ─── */}
            <div className="w-full flex justify-center py-[100px] px-12 md:py-[60px] md:px-8 sm:px-6 sm:py-[60px]">
                <div
                    className="w-full max-w-[1200px] grid gap-[60px] grid-cols-1 md:grid-cols-2 md:gap-10
          "
                >

                    {/* ─── LEFT: Experience Info ─── */}
                    <div
                        className="bg-[#0A0A0A] border border-white/[0.08] p-7 flex flex-col gap-5"
                        data-aos="fade-right"
                        data-aos-duration="800"
                        data-aos-delay="100"
                    >
                        <h2 className="text-white text-[18px] font-semibold uppercase tracking-[0.12em]">
                            The Experience
                        </h2>

                        <div className="w-full h-px bg-white/[0.08]" />

                        <p className="text-[13px] leading-[1.6] text-white/65">
                            Our reservation policy ensures an uncompromising standard of service and atmosphere.
                            Tables are held for 15 minutes past the booking time.
                        </p>

                        <p className="text-[13px] leading-[1.6] text-white/65">
                            For parties larger than 8, or for private event inquiries, please contact our VIP concierge directly.
                        </p>

                        <div className="w-full h-px bg-white/[0.08]" />

                        {/* Contact */}
                        <div className="flex items-center gap-3">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D6A37C" strokeWidth="1.8" strokeLinecap="round">
                                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.5 2.18 2 2 0 012.46.5h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.79 8.09a16 16 0 006.12 6.12l1.27-.95a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                            </svg>
                            <div className="flex flex-col gap-[2px]">
                                <span className="text-[10px] uppercase tracking-[0.14em] text-white/40">Concierge Desk</span>
                                <span className="text-[#D6A37C] text-[14px] font-medium tracking-[0.04em]">
                                    +1 (555) 019-8472
                                </span>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="flex flex-col gap-2 mt-1">
                            {[
                                { day: "Mon – Thu", time: "7:00 PM – 1:00 AM" },
                                { day: "Fri – Sat", time: "7:00 PM – 3:00 AM" },
                                { day: "Sunday", time: "5:00 PM – 12:00 AM" },
                            ].map((row) => (
                                <div key={row.day} className="flex justify-between items-center">
                                    <span className="text-[11px] uppercase tracking-[0.1em] text-white/40">{row.day}</span>
                                    <span className="text-[12px] text-white/70">{row.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ─── RIGHT: Booking Form ─── */}
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-4"
                        data-aos="fade-left"
                        data-aos-duration="800"
                        data-aos-delay="200"
                    >

                        {/* Field Labels helper */}
                        {/* Full Name */}
                        <div className="flex flex-col gap-[6px]">
                            <label className="text-[10px] uppercase tracking-[0.14em] text-white/40">Full Name</label>
                            <input
                                type="text" name="name" placeholder="Enter your name"
                                value={form.name} onChange={handleChange} required
                                className={inputClass}
                            />
                        </div>

                        {/* Phone */}
                        <div className="flex flex-col gap-[6px]">
                            <label className="text-[10px] uppercase tracking-[0.14em] text-white/40">Phone Number</label>
                            <input
                                type="tel" name="phone" placeholder="Enter phone number"
                                value={form.phone} onChange={handleChange}
                                inputMode="numeric" pattern="[0-9+\-\s]*" required
                                className={inputClass}
                            />
                        </div>

                        {/* Guests / Date / Time Row */}
                        <div className="grid grid-cols-3 gap-3 sm:grid-cols-1">

                            {/* Guests */}
                            <div className="flex flex-col gap-[6px]">
                                <label className="text-[10px] uppercase tracking-[0.14em] text-white/40">Guests</label>
                                <div className="relative">
                                    <select
                                        name="guests" value={form.guests} onChange={handleChange} required
                                        className={`${inputClass} appearance-none cursor-pointer`}
                                        style={{ color: form.guests ? "#ffffff" : "rgba(255,255,255,0.3)" }}
                                    >
                                        <option value="" disabled hidden>Select</option>
                                        {["1", "2", "3", "4", "5", "6+"].map((n) => (
                                            <option key={n} value={n}>{n} {n === "1" ? "Person" : "People"}</option>
                                        ))}
                                    </select>
                                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                                            <path d="M2 4L6 8L10 4" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {/* Date */}
                            <div className="flex flex-col gap-[6px]">
                                <label className="text-[10px] uppercase tracking-[0.14em] text-white/40">Date</label>
                                <input
                                    type="date" name="date" value={form.date} onChange={handleChange} required
                                    className={inputClass}
                                />
                            </div>

                            {/* Time */}
                            <div className="flex flex-col gap-[6px]">
                                <label className="text-[10px] uppercase tracking-[0.14em] text-white/40">Time</label>
                                <input
                                    type="time" name="time" value={form.time} onChange={handleChange} required
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        {/* Special Requests */}
                        <div className="flex flex-col gap-[6px]">
                            <label className="text-[10px] uppercase tracking-[0.14em] text-white/40">
                                Special Requests <span className="text-white/25">(Optional)</span>
                            </label>
                            <textarea
                                name="special" placeholder="Dietary requirements or celebration details..."
                                value={form.special} onChange={handleChange} rows={4}
                                className={`${inputClass} h-auto py-3 resize-none`}
                            />
                        </div>

                        {/* CTAs */}
                        <div className="flex gap-3 mt-1 sm:flex-col">
                            <button
                                type="submit"
                                className="
                  flex-1 py-3
                  bg-[#D6A37C] hover:bg-[#c8926a]
                  text-black text-[12px] font-semibold tracking-[0.12em] uppercase
                  border-none cursor-pointer
                  transition-colors duration-300 ease-in-out
                "
                            >
                                Reserve Now
                            </button>
                            <button
                                type="button" onClick={handleWhatsApp}
                                className="
                  flex-1 py-3
                  bg-transparent border border-[#D6A37C]/60
                  text-white text-[12px] font-medium tracking-[0.12em] uppercase
                  cursor-pointer
                  transition-all duration-300 ease-in-out
                  hover:border-[#D6A37C] hover:text-[#D6A37C]
                  flex items-center justify-center gap-2
                "
                            >
                                WhatsApp Booking
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}