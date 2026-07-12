import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { BUSINESS, HERO_IMAGE } from "@/lib/business";

export default function Hero() {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Taller de Floristería Valentina"
          className="w-full h-full object-cover"
          style={{ transform: `scale(1.15) translateY(${offset * 0.25}px)`, willChange: "transform" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#1A3C34]/70" />
      </div>

      <div className="relative z-10 text-center text-white px-6">
        <div className="flex items-center justify-center gap-2 mb-6 text-[#2EC4B6]">
          <Star className="w-4 h-4 fill-[#2EC4B6]" />
          <span className="text-sm tracking-widest uppercase">{BUSINESS.rating} · {BUSINESS.established}</span>
        </div>
        <h1 className="serif text-6xl sm:text-8xl md:text-[10rem] leading-none mb-6 font-medium">Arte Vivo.</h1>
        <p className="text-base md:text-xl tracking-[0.25em] uppercase font-light mb-12">{BUSINESS.name}</p>
        <Link
          to="/categoria/bodas"
          className="inline-block border-b-2 border-white pb-2 text-lg hover:text-[#2EC4B6] hover:border-[#2EC4B6] transition-all"
        >
          Explorar la Colección
        </Link>
      </div>
    </section>
  );
}