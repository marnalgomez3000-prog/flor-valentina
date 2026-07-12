import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export default function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 px-6 md:px-12 border-t border-[#1A3C34]/10">
      <div className="max-w-[110rem] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="serif text-2xl mb-4">{BUSINESS.name}</div>
          <p className="text-sm text-[#1A3C34]/60 leading-relaxed">{BUSINESS.tagline}. Diseño floral de alta gama en Zaragoza.</p>
        </div>

        <div>
          <h4 className="font-semibold mb-6 italic serif text-xl">Contacto</h4>
          <a href={`tel:${BUSINESS.phoneRaw}`} className="flex items-center gap-2 mb-3 text-sm text-[#1A3C34]/70 hover:text-[#2EC4B6]"><Phone className="w-4 h-4" />{BUSINESS.phone}</a>
          <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2 mb-3 text-sm text-[#1A3C34]/70 hover:text-[#2EC4B6]"><Mail className="w-4 h-4" />{BUSINESS.email}</a>
          <a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-green-600 font-semibold mt-4 hover:text-green-700"><MessageCircle className="w-4 h-4" />Soporte por WhatsApp</a>
        </div>

        <div>
          <h4 className="font-semibold mb-6 italic serif text-xl">Legal</h4>
          <nav className="space-y-2 text-sm text-[#1A3C34]/60">
            <Link to="/legal/privacidad" className="block hover:text-[#1A3C34]">Política de Privacidad</Link>
            <Link to="/legal/cookies" className="block hover:text-[#1A3C34]">Política de Cookies</Link>
            <Link to="/legal/aviso-legal" className="block hover:text-[#1A3C34]">Aviso Legal</Link>
            <Link to="/gestion" className="block hover:text-[#1A3C34] pt-2 text-[#2EC4B6]">Acceso empleados</Link>
          </nav>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h4 className="font-semibold mb-6 italic serif text-xl">Institucional</h4>
            <div className="flex gap-4 flex-wrap">
              <div className="w-24 h-14 bg-[#1A3C34]/5 rounded flex items-center justify-center text-[9px] text-center text-[#1A3C34]/50 px-1">FONDOS FEDER · UE</div>
              <div className="w-24 h-14 bg-[#1A3C34]/5 rounded flex items-center justify-center text-[9px] text-center text-[#1A3C34]/50 px-1">KIT DIGITAL</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[110rem] mx-auto mt-16 pt-6 border-t border-[#1A3C34]/10 text-center">
        <p className="text-[11px] text-[#1A3C34]/40">© {new Date().getFullYear()} {BUSINESS.name}. Creado con excelencia floral en Zaragoza.</p>
      </div>
    </footer>
  );
}