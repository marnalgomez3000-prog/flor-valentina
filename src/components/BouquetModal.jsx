import React from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Flower2, Leaf, Scissors, Droplets, MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const STOCK = {
  disponible: { label: "Disponible", color: "text-[#2EC4B6]" },
  temporada: { label: "De temporada", color: "text-amber-600" },
  agotado: { label: "Agotado", color: "text-red-500" }
};

export default function BouquetModal({ bouquet, open, onOpenChange }) {
  if (!bouquet) return null;
  const stock = STOCK[bouquet.stock_status] || STOCK.disponible;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-[#FDFBF7] border-none max-h-[92vh] overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="h-72 md:h-full min-h-[300px]">
            <img src={bouquet.image_url} alt={bouquet.name} className="w-full h-full object-cover" />
          </div>

          <div className="p-8 md:p-10">
            <p className={`text-xs uppercase tracking-widest mb-2 ${stock.color}`}>{stock.label}</p>
            <h2 className="serif text-4xl mb-2">{bouquet.name}</h2>
            <p className="text-2xl text-[#2EC4B6] font-medium mb-6">{bouquet.price?.toFixed(2)} €</p>
            {bouquet.description && <p className="text-[#1A3C34]/70 mb-6 leading-relaxed">{bouquet.description}</p>}

            {bouquet.main_flowers?.length > 0 && (
              <Detail icon={Flower2} title="Flores principales">
                {bouquet.main_flowers.join(", ")}
              </Detail>
            )}
            {bouquet.foliage?.length > 0 && (
              <Detail icon={Leaf} title="Verdes y follaje">
                {bouquet.foliage.join(", ")}
              </Detail>
            )}
            {bouquet.technique && (
              <Detail icon={Scissors} title="Técnica de montaje">
                {bouquet.technique}
              </Detail>
            )}
            {bouquet.care_instructions?.length > 0 && (
              <Detail icon={Droplets} title="Cuidados">
                <ul className="list-disc list-inside space-y-1">
                  {bouquet.care_instructions.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </Detail>
            )}

            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hola, me interesa el ramo "${bouquet.name}" (${bouquet.price?.toFixed(2)} €)`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full flex items-center justify-center gap-2 bg-[#1A3C34] text-white py-4 rounded-full hover:bg-[#2EC4B6] transition-all text-sm uppercase tracking-widest"
            >
              <MessageCircle className="w-4 h-4" /> Consultar por WhatsApp
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Detail({ icon: Icon, title, children }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 text-[#2EC4B6] mb-1">
        <Icon className="w-4 h-4" />
        <span className="text-xs uppercase tracking-widest font-semibold">{title}</span>
      </div>
      <div className="text-[#1A3C34]/80 text-sm leading-relaxed pl-6">{children}</div>
    </div>
  );
}