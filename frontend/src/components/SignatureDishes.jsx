// SignatureDishes.jsx
import { Link } from "react-router-dom";

const dishes = [
  {
    id: 1,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGCCWm_yiBLOqIUwPpFlqxxwAakXRXrywtS4GDio0FhngHZOKHPf5_YK0QmhD0QDMZOLNCCTXB1YKzQdkhrOBAHZv06QRJTog0pVcBTJKZoe9iaWPk4us1uuY2x5kPyPNxGAKAf3T3N5tj8l02GyY5TW4PD_Z1iPu6LGqE_Dzi0oRYWfHIfsxn9MLo9ISN4Sp4y8UBPeMRvAwFpkzs-MmC7wW-I-PcM6RDJjZmiVuc2QvFVHgNKH7LI78f1qO6IVNye00e2wy_kKg",
    title: "Spicy Fire Wings",
    description: "Crispy wings tossed in our signature hot sauce.",
  },
  {
    id: 2,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-eG0w7RaVsjUxSP47Vs_vGR0xQm6RFP_vAcZ_vHbteOb_dQXOBTdoSVp94ONqtkTn6XxjOq9O_uHMeH-dsUs5AxZpyGDQ04aAVHGu7Ysk8OQx8XIYx0jp2SJKuKa3UTmJzgpMzDXJm4a9PlF5wHshHPPEmvmgpuVpGDPf4OOf8hKCI7poPoPUJ-AtND8Oqx1EZtzqqJlZFEpS0v2Z9isLo7ieablakcojfgtsGpWuam7URlbvL6B8c9PUY04ed0bbY5Jj14lMgkM",
    title: "Signature Shisha",
    description: "Premium imported flavors served with ice.",
  },
  {
    id: 3,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnWGEjZJL9CCpDjIqsxHHs58CDfrw4r47YYErruVeJkz36rC_PO1LShZbD6KIxwLQsCCqeOL9Styopqc9gdWMl217HDtcpbHBg6D4cizWBjou748JgItUAybSACpeEfV-f2M2rrDcTOQ5P80XmGg2c-Yk9kM4SRnaBdJNXZXm3PR1g2WgLE5nXbvvFNXuA5fu7Mc0JcQUH9RUYfKD5w00fc6Ue1oMEVLCgU0TEn_OZ1aPyt3Vvw0U-WqHPfFTQ-unZ3f8JwcWyzL4",
    title: "The Local Heights",
    description: "Our signature gin cocktail with elderflower.",
  },
];

export default function SignatureDishes() {
  return (
    <section
      className="
        w-full bg-black
        py-[100px] px-12
        md:px-8
        sm:py-[60px] sm:px-6
        flex flex-col gap-12
      "
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-12">

        {/* ─── Header Row ─── */}
        <div
          className="
            flex items-center justify-between
            sm:flex-col sm:items-start sm:gap-4
          "
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="100"
        >
          {/* Title */}
          <h2 className="text-white font-semibold uppercase tracking-[0.12em] text-[26px] sm:text-[20px]">
            Signature Dishes
          </h2>

          {/* CTA */}
          <Link
            to="/menu"
            className="inline-block text-[12px] font-medium tracking-[0.12em] uppercase text-white px-5 py-[10px] border border-[#D6A37C] transition-all duration-300 ease-in-out hover:bg-[#D6A37C] hover:text-black"
          >
            View Full Menu
          </Link>
        </div>

        {/* ─── Cards Grid ─── */}
        <div
          className="grid gap-7 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        >
          {dishes.map((dish, index) => (
            <DishCard key={dish.id} {...dish} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}

function DishCard({ image, title, description, index }) {
  return (
    <div
      className="
        group
        flex flex-col
        bg-[#0A0A0A]
        border border-white/[0.08]
        overflow-hidden
        transition-all duration-300 ease-in-out
        hover:border-[#D6A37C]/40
      "
      data-aos="fade-up"
      data-aos-duration="800"
      data-aos-delay={100 + index * 120}
    >
      {/* Image Wrapper */}
      <div className="w-full h-[200px] overflow-hidden bg-[#111111]">
        <img
          src={image}
          alt={title}
          className="
            w-full h-full object-cover
            transition-transform duration-[400ms] ease-in-out
            group-hover:scale-[1.05]
          "
          draggable={false}
        />
      </div>

      {/* Content Block */}
      <div className="p-4 flex flex-col">
        {/* Dish Title */}
        <h3
          className="text-white text-[12px] font-semibold tracking-[0.12em] uppercase"
        >
          {title}
        </h3>

        {/* Description */}
        <p
          className="mt-[6px] text-[12px] text-white/60 leading-[1.5]"
        >
          {description}
        </p>
      </div>
    </div>
  );
}