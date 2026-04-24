// ReservationConfirmed.jsx
import { Link, useLocation } from "react-router-dom";

const WHATSAPP_NUMBER = "919XXXXXXXXX";

function generateBookingId() {
    return "LH-" + Math.floor(10000 + Math.random() * 90000);
}

export default function ReservationConfirmed() {
    const location = useLocation();
    const booking = location.state || {
        name: "Rahul Sharma", phone: "+91 98765 43210",
        guests: "2", date: "2026-05-03", time: "20:00",
    };

    const bookingId = generateBookingId();

    const formattedDate = booking.date
        ? new Date(booking.date).toLocaleDateString("en-IN", {
            weekday: "short", day: "2-digit", month: "short", year: "numeric",
        })
        : "—";

    const formattedTime = booking.time
        ? new Date(`2000-01-01T${booking.time}`).toLocaleTimeString("en-IN", {
            hour: "2-digit", minute: "2-digit", hour12: true,
        })
        : "—";

    const details = [
        { label: "Name", value: booking.name || "—" },
        { label: "Phone", value: booking.phone || "—" },
        { label: "Guests", value: booking.guests ? `${booking.guests} ${Number(booking.guests) === 1 ? "Guest" : "Guests"}` : "—" },
        { label: "Date", value: formattedDate },
        { label: "Time", value: formattedTime },
    ];

    const handleWhatsApp = () => {
        const msg =
            `Hi! Confirming my reservation.\nBooking ID: ${bookingId}\n` +
            `Name: ${booking.name}\nPhone: ${booking.phone}\n` +
            `Date: ${formattedDate}\nTime: ${formattedTime}\nGuests: ${booking.guests}`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    };

    return (
        <>
            <main
                className="w-full min-h-screen bg-[#000000] flex items-center justify-center px-6 py-10"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
                <div
                    className="
            w-full max-w-[520px]
            bg-[#0A0A0A] border border-white/[0.08]
            p-8 sm:p-6
            flex flex-col items-center text-center gap-5
          "
                    style={{ animation: "fadeInUp 0.6s ease both" }}
                >

                    {/* Success Icon */}
                    <div className="flex items-center justify-center w-12 h-12 border border-[#D6A37C]/30">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                            stroke="#D6A37C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6L9 17l-5-5" />
                        </svg>
                    </div>

                    {/* Status Badge */}
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-black bg-[#D6A37C] px-3 py-[5px]">
                        Confirmed
                    </span>

                    {/* Heading */}
                    <h1 className="text-white text-[20px] font-semibold uppercase tracking-[0.12em] leading-[1.3]">
                        Reservation Confirmed
                    </h1>

                    {/* Subtext */}
                    <p className="text-[13px] leading-[1.6] text-white/65 max-w-[380px]">
                        Your table has been successfully reserved. We look forward to hosting you.
                    </p>

                    {/* Booking ID */}
                    <p className="text-[11px] tracking-[0.12em] uppercase text-white/40">
                        Booking ID:{" "}
                        <span className="text-[#D6A37C]/80 font-medium">{bookingId}</span>
                    </p>

                    {/* Details Block */}
                    <div className="w-full mt-[10px] p-4 bg-[#000000] border border-white/[0.06] flex flex-col gap-[10px]">
                        {details.map((row) => (
                            <div key={row.label} className="flex items-center justify-between gap-3">
                                <span className="text-[11px] uppercase tracking-[0.12em] text-white/50 shrink-0">
                                    {row.label}
                                </span>
                                <span className="text-[13px] text-white text-right">{row.value}</span>
                            </div>
                        ))}
                    </div>

                    {/* Note */}
                    <p className="text-[12px] text-white/50 leading-[1.6] max-w-[400px]">
                        Please arrive 10–15 minutes early. Tables are held for 15 minutes past booking time.
                    </p>

                    {/* CTAs */}
                    <div className="flex gap-3 w-full mt-[10px] sm:flex-col">
                        <button
                            onClick={handleWhatsApp}
                            className="
                flex-1 h-[44px] flex items-center justify-center gap-2
                bg-[#D6A37C] hover:bg-[#c8926a]
                text-black text-[12px] font-semibold tracking-[0.12em] uppercase
                border-none cursor-pointer transition-colors duration-300
              "
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            Confirm on WhatsApp
                        </button>
                        <Link
                            to="/"
                            className="
                flex-1 h-[44px] flex items-center justify-center
                border border-white/40 bg-transparent
                text-white text-[12px] font-medium tracking-[0.12em] uppercase
                transition-all duration-300
                hover:border-[#D6A37C] hover:text-[#D6A37C]
              "
                        >
                            Back to Home
                        </Link>
                    </div>

                </div>
            </main>

            <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </>
    );
}