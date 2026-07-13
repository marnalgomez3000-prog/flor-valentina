import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { CATEGORY_MAP } from "@/lib/business";

export default function Category() {
  const { slug } = useParams();
  const cat = CATEGORY_MAP[slug];

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <Nav />

      <header className="pt-40 pb-16 px-6 md:px-12 max-w-[110rem] mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-[#1A3C34]/60 hover:text-[#2EC4B6] mb-8"><ArrowLeft className="w-4 h-4" /> Volver al inicio</Link>
        <span className="text-[#2EC4B6] uppercase tracking-widest text-sm">Colección</span>
        <h1 className="serif text-5xl md:text-7xl mt-4">{cat?.name || "Categoría"}</h1>
        {cat?.desc && <p className="text-lg text-[#1A3C34]/60 mt-4 max-w-xl">{cat.desc}</p>}
      </header>

      <main className="px-6 md:px-12 max-w-[110rem] mx-auto pb-32">
        {cat?.image && <img src={cat.image} alt={cat.name} className="w-full h-[45vh] min-h-80 object-cover rounded-2xl" />}
        <div className="text-center py-20">
          <p className="serif text-3xl mb-4">Colección en preparación</p>
          <p className="text-[#1A3C34]/60">Contacta con nosotros para conocer las creaciones disponibles.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
