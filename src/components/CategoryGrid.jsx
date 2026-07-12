import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Wand2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CATEGORIES, DESIGNER_IMAGE } from "@/lib/business";

export default function CategoryGrid() {
  return (
    <section id="catalog" className="bg-[#1A3C34] text-[#FDFBF7] py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-[110rem] mx-auto">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-16 gap-6">
          <h2 className="serif text-5xl md:text-7xl leading-none">Colecciones<br />Curadas</h2>
          <p className="md:text-right max-w-md italic opacity-80 leading-relaxed">
            Cada categoría representa una frecuencia emocional distinta, diseñada para comunicar
            aquello que las palabras no alcanzan.
          </p>
        </div>

        {/* Diseñador a medida — destacado */}
        <Reveal>
          <Link
            to="/disenador"
            className="group relative block h-[300px] md:h-[360px] rounded-2xl overflow-hidden mb-8"
          >
            <img src={DESIGNER_IMAGE} alt="Diseñador de ramos a medida" className="w-full h-full object-cover opacity-60 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A3C34] via-[#1A3C34]/40 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 max-w-2xl">
              <div className="flex items-center gap-3 text-[#2EC4B6] mb-4">
                <Wand2 className="w-5 h-5" />
                <span className="uppercase tracking-widest text-sm">Experiencia exclusiva</span>
              </div>
              <h3 className="serif text-4xl md:text-6xl mb-4">Diseñador de Ramos a Medida</h3>
              <p className="opacity-80 mb-6">Crea tu ramo paso a paso: elige la ocasión, la paleta y el presupuesto.</p>
              <span className="inline-flex items-center gap-2 text-sm uppercase tracking-widest group-hover:gap-4 transition-all">
                Comenzar <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.slug} delay={(i % 3) * 0.1}>
              <Link to={`/categoria/${cat.slug}`} className="group relative block overflow-hidden h-[440px] rounded-2xl">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1215] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="serif text-4xl mb-1">{cat.name}</h3>
                  <p className="text-sm opacity-70 mb-3">{cat.desc}</p>
                  <p className="text-xs uppercase tracking-widest text-[#2EC4B6] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                    Ver colección <ArrowUpRight className="w-3 h-3" />
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}