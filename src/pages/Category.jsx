const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BouquetCard from "@/components/BouquetCard";
import BouquetModal from "@/components/BouquetModal";
import { CATEGORY_MAP } from "@/lib/business";

export default function Category() {
  const { slug } = useParams();
  const cat = CATEGORY_MAP[slug];
  const [bouquets, setBouquets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    db.entities.Bouquet.filter({ category: slug }, "-created_date").then((res) => {
      setBouquets(res);
      setLoading(false);
    });
  }, [slug]);

  const openModal = (b) => { setSelected(b); setOpen(true); };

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
        {loading ? (
          <div className="flex justify-center py-32"><div className="w-8 h-8 border-4 border-[#1A3C34]/20 border-t-[#2EC4B6] rounded-full animate-spin" /></div>
        ) : bouquets.length === 0 ? (
          <div className="text-center py-24">
            <p className="serif text-3xl mb-4">Colección en preparación</p>
            <p className="text-[#1A3C34]/60">Muy pronto tendremos nuevas creaciones en esta categoría.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bouquets.map((b, i) => (
              <BouquetCard key={b.id} bouquet={b} delay={(i % 3) * 0.1} onClick={() => openModal(b)} />
            ))}
          </div>
        )}
      </main>

      <BouquetModal bouquet={selected} open={open} onOpenChange={setOpen} />
      <Footer />
    </div>
  );
}