// VibeSection.jsx
import { Link } from "react-router-dom";
import img_1 from "../assets/images/vibe-img-1.png";
import img_2 from "../assets/images/vibe-img-2.png";

export default function Vibe() {
  return (
    <section
      className="w-full bg-[#000000] py-[100px] px-12 md:px-6 sm:py-[60px] sm:px-6"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div
        className="
          max-w-[1280px] mx-auto
          flex flex-col md:flex-row items-center justify-around gap-16
          lg:flex-row
          md:flex-col md:items-start md:gap-12
        "
      >

        {/* ─── LEFT: Content Block ─── */}
        <div
          className="flex flex-col max-w-[520px] md:max-w-full"
          data-aos="fade-right"
          data-aos-duration="900"
          data-aos-delay="100"
        >

          {/* Heading */}
          <h2
            className="text-white font-semibold uppercase tracking-[0.12em] leading-[1.2]"
            style={{ fontSize: "clamp(22px, 2.5vw, 28px)" }}
          >
            The Vibe You Come For
          </h2>

          {/* Description */}
          <p
            className="mt-[18px] text-[14px] sm:text-[13px] font-normal leading-[1.6] tracking-[0.02em] text-white/70 max-w-[460px]"
          >
            Step into a high-octane atmosphere where the music is loud, the
            drinks are strong, and the crowd is unmatched. Our open-air rooftop
            offers the perfect backdrop for unforgettable nights in Punjabi Bagh.
          </p>

          {/* CTA — Gallery */}
          <Link
            to="/gallery"
            className="
              mt-[26px] w-fit
              inline-block
              text-[12px] font-medium tracking-[0.12em] uppercase
              text-white
              px-[22px] py-[10px]
              border border-white/40
              bg-transparent
              transition-all duration-300 ease-in-out
              hover:border-[#D6A37C] hover:text-[#D6A37C]
            "
          >
            Gallery
          </Link>
        </div>

        {/* ─── RIGHT: Image Composition ─── */}
        <div className="flex gap-6 flex-col md:flex-row overflow-hidden">

          {/* Image 1 */}
          <div
            className="aspect-square overflow-hidden shrink-0"
            data-aos="fade-left"
            data-aos-duration="900"
            data-aos-delay="200"
          >
            <img
              src={img_1}
              alt="DJ at Local Heights"
              className="
                w-70 object-cover
                transition-all duration-[400ms] ease-in-out
                hover:grayscale-0 hover:scale-[1.03]
              "
              draggable={false}
            />
          </div>

          {/* Image 2 */}
          <div
            className="aspect-square mt-6 overflow-hidden bg-[#111111] shrink-0"
            data-aos="fade-left"
            data-aos-duration="900"
            data-aos-delay="350"
          >
            <img
              src={img_2}
              alt="Cocktails at Local Heights"
              className="
                w-70 object-cover
                transition-all duration-[400ms] ease-in-out
                hover:grayscale-0 hover:scale-[1.03]
              "
              draggable={false}
            />
          </div>

        </div>

      </div>
    </section>
  );
}