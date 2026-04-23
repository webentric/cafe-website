// Navbar.jsx
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
    { label: "Home", to: "/" },
    { label: "Menu", to: "/menu" },
    { label: "Events", to: "/events" },
    { label: "Gallery", to: "/gallery" },
    { label: "Contact", to: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    // Prevent body scroll when menu is open
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "unset";
        return () => (document.body.style.overflow = "unset");
    }, [isOpen]);

    const desktopLinkClass = ({ isActive }) =>
        `relative text-[12px] font-medium tracking-[0.14em] uppercase transition-all duration-[250ms] ease-in-out pb-[6px] cursor-pointer ${isActive
            ? "text-[#D6A37C] border-b border-[#D6A37C]"
            : "text-white/60 hover:text-white hover:border-b hover:border-[#D6A37C]"
        }`;

    const mobileLinkClass = ({ isActive }) =>
        `text-[13px] font-medium tracking-[0.14em] uppercase transition-all duration-[250ms] ease-in-out pb-[6px] w-fit cursor-pointer ${isActive
            ? "text-[#D6A37C] border-b border-[#D6A37C]"
            : "text-white/60 hover:text-white hover:border-b hover:border-[#D6A37C]"
        }`;

    return (
        <>
            {/* ─── Main Navbar ─── */}
            <nav
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="fixed top-0 left-0 w-full z-[999] bg-[#000000]/40 backdrop-blur border-b border-white/[0.08]"
            >
                <div className="h-[72px] px-12 lg:px-12 md:px-6 flex items-center justify-between">

                    {/* Logo */}
                    <NavLink
                        to="/"
                        className="text-white text-[18px] font-semibold tracking-[0.08em] uppercase"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                        Local Heights
                    </NavLink>

                    {/* Desktop Nav Links */}
                    <ul className="hidden md:flex items-center gap-8 lg:gap-8 md:gap-5">
                        {navLinks.map(({ label, to }) => (
                            <li key={to}>
                                <NavLink to={to} className={desktopLinkClass} end={to === "/"}>
                                    {label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* Right: CTA + Hamburger */}
                    <div className="flex items-center gap-4">
                        {/* Reserve Table Button */}
                        <NavLink
                            to="/reserve"
                            className={({ isActive }) =>
                                `hidden md:inline-block text-[12px] font-medium tracking-[0.12em] uppercase px-5 py-[10px] border transition-all duration-300 ease-in-out ${isActive
                                    ? "bg-[#D6A37C] text-black border-[#D6A37C]"
                                    : "bg-transparent text-white border-[#D6A37C] hover:bg-[#D6A37C] hover:text-black"
                                }`
                            }
                            style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                            Reserve Table
                        </NavLink>

                        {/* Hamburger — Mobile only */}
                        <button
                            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px] focus:outline-none z-[1001] relative"
                            onClick={() => setIsOpen((prev) => !prev)}
                            aria-label="Toggle menu"
                        >
                            {/* Bar 1 */}
                            <span
                                className={`block h-[1.5px] bg-white transition-all duration-300 ease-in-out origin-center ${isOpen ? "w-6 rotate-45 translate-y-[6.5px]" : "w-6"
                                    }`}
                            />
                            {/* Bar 2 */}
                            <span
                                className={`block h-[1.5px] bg-white transition-all duration-300 ease-in-out ${isOpen ? "w-0 opacity-0" : "w-6 opacity-100"
                                    }`}
                            />
                            {/* Bar 3 */}
                            <span
                                className={`block h-[1.5px] bg-white transition-all duration-300 ease-in-out origin-center ${isOpen ? "w-6 -rotate-45 -translate-y-[6.5px]" : "w-6"
                                    }`}
                            />
                        </button>
                    </div>
                </div>
            </nav>

            {/* ─── Mobile Backdrop ─── */}
            <div
                onClick={() => setIsOpen(false)}
                className={`fixed inset-0 z-[998] bg-black/60 backdrop-blur md:hidden transition-opacity duration-300 ease-in-out ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            />

            {/* ─── Mobile Slide-in Panel ─── */}
            <div
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className={`fixed top-0 right-0 h-full w-[75%] mt-18 pb-18 max-w-[320px] z-[999] bg-[#000000] border-l border-white/[0.08] flex flex-col md:hidden transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >

                {/* Nav Links */}
                <ul className="flex flex-col gap-0 px-6 pt-8 flex-1">
                    {navLinks.map(({ label, to }, index) => (
                        <li
                            key={to}
                            className="border-b border-white/[0.06] py-5"
                            style={{
                                transitionDelay: isOpen ? `${index * 60 + 100}ms` : "0ms",
                            }}
                        >
                            <NavLink
                                to={to}
                                end={to === "/"}
                                className={mobileLinkClass}
                                onClick={() => setIsOpen(false)}
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Reserve Table — Bottom of Panel */}
                <div className="px-6 py-8 border-t border-white/[0.08]">
                    <NavLink
                        to="/reserve"
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                            `block text-center text-[12px] font-medium tracking-[0.12em] uppercase px-5 py-[12px] border transition-all duration-300 ease-in-out ${isActive
                                ? "bg-[#D6A37C] text-black border-[#D6A37C]"
                                : "bg-transparent text-white border-[#D6A37C] hover:bg-[#D6A37C] hover:text-black"
                            }`
                        }
                    >
                        Reserve Table
                    </NavLink>
                </div>
            </div>
        </>
    );
}