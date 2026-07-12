import React from "react";
import Reveal from "@/components/Reveal";

export default function BouquetCard({ bouquet, delay = 0, onClick }) {
  return (
    <Reveal delay={delay}>
      <button onClick={onClick} className="group text-left w-full">
        <div className="relative overflow-hidden rounded-2xl h-[420px] mb-4">
          <img src={bouquet.image_url} alt={bouquet.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          {bouquet.stock_status === "agotado" && (
            <span className="absolute top-4 left-4 bg-white/90 text-[#1A3C34] text-xs uppercase tracking-widest px-3 py-1 rounded-full">Agotado</span>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
            <span className="text-white text-xs uppercase tracking-widest border-b border-white pb-1">Ver detalle</span>
          </div>
        </div>
        <div className="flex justify-between items-baseline">
          <h3 className="serif text-2xl">{bouquet.name}</h3>
          <span className="text-[#2EC4B6] font-medium">{bouquet.price?.toFixed(2)} €</span>
        </div>
        {bouquet.description && <p className="text-sm text-[#1A3C34]/60 mt-1 line-clamp-2">{bouquet.description}</p>}
      </button>
    </Reveal>
  );
}