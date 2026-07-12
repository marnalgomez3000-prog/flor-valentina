import React from "react";
import Reveal from "@/components/Reveal";
import { BUSINESS, ABOUT_IMAGE } from "@/lib/business";

export default function About() {
  return (
    <section id="about" className="max-w-[110rem] mx-auto px-6 md:px-12 py-24 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
      <Reveal>
        <span className="text-[#2EC4B6] font-semibold uppercase tracking-widest text-sm">Nuestro Legado</span>
        <h2 className="serif text-4xl md:text-6xl mt-6 mb-8 leading-tight">
          Emociones cultivadas con precisión botánica.
        </h2>
        <p className="text-lg leading-relaxed text-[#1A3C34]/70 mb-8">
          En el corazón de Zaragoza, {BUSINESS.name} es mucho más que una floristería: es un patrimonio
          de aroma y color. Cada composición nace del cuidado artesanal y de una selección exquisita de
          especies raras y sostenibles.
        </p>

        <div className="border-l-2 border-[#2EC4B6] pl-6 py-2">
          <p className="serif text-2xl md:text-3xl text-[#1A3C34]">{BUSINESS.owner.name}</p>
          <p className="text-sm uppercase tracking-widest text-[#2EC4B6] mb-3">{BUSINESS.owner.role}</p>
          <p className="text-[#1A3C34]/70 leading-relaxed">{BUSINESS.owner.bio}</p>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="relative h-[420px] md:h-[600px] overflow-hidden rounded-tr-[120px] rounded-bl-[120px]">
          <img src={ABOUT_IMAGE} alt="Valentina trabajando" className="w-full h-full object-cover" />
        </div>
      </Reveal>
    </section>
  );
}