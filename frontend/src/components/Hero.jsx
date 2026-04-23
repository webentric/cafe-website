// Hero.jsx
import { Link } from "react-router-dom";
import hero_bg from '../assets/images/hero-bg.png'

export default function Hero() {
  return (
    <section
      className="relative w-full h-screen flex items-center justify-center text-center overflow-hidden"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >

      {/* ─── Background Image ─── */}
      <img
        src={hero_bg} // Replace with your rooftop nightlife image
        alt="Local Heights Rooftop"
        className="absolute top-0 left-0 w-full h-full object-cover object-center"
        draggable={false}
      />

      {/* ─── Gradient Overlay ─── */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.75), rgba(0,0,0,0.55), rgba(0,0,0,0.8))",
        }}
      />

      {/* ─── Content Wrapper ─── */}
      <div
        className="
          relative z-[2]
          max-w-[900px] lg:max-w-[900px] md:max-w-[700px]
          px-6
          animate-fadein
        "
      >
        {/* Heading */}
        <h1
          className="
            text-white font-bold uppercase leading-[1.2] tracking-[0.08em]
            text-[48px] lg:text-[48px] md:text-[36px] text-[26px]
          "
          style={{
            fontSize: "clamp(26px, 5vw, 48px)",
            lineHeight: "1.2",
          }}
        >
          Punjabi Bagh&apos;s Ultimate <br className="hidden sm:block" />
          Rooftop Party Destination
        </h1>

        {/* Subheading */}
        <p
          className="
            mt-4
            font-normal tracking-[0.05em]
            text-white/75
          "
          style={{
            fontSize: "clamp(13px, 1.5vw, 14px)",
          }}
        >
          Loud music, premium food, hookah, and unforgettable nights
        </p>

        {/* ─── CTA Buttons ─── */}
        <div
          className="
            mt-7
            flex flex-wrap justify-center gap-4
            sm:flex-row flex-col
            sm:items-center items-stretch
          "
        >
          {/* Primary — Reserve Table */}
          <Link
            to="/reserve"
            className="
              group
              inline-block
              text-[12px] font-medium tracking-[0.12em] uppercase
              text-white
              px-[26px] py-[12px]
              border border-[#D6A37C]
              bg-transparent
              transition-all duration-300 ease-in-out
              hover:bg-[#D6A37C] hover:text-black
              sm:w-auto w-full text-center
            "
          >
            Reserve Table
          </Link>

          {/* Secondary — View Menu */}
          <Link
            to="/menu"
            className="
              inline-block
              text-[12px] font-medium tracking-[0.12em] uppercase
              text-white
              px-[26px] py-[12px]
              border border-white/40
              bg-transparent
              transition-all duration-300 ease-in-out
              hover:border-[#D6A37C] hover:text-[#D6A37C]
              sm:w-auto w-full text-center
            "
          >
            View Menu
          </Link>
        </div>
      </div>
    </section>
  );
}