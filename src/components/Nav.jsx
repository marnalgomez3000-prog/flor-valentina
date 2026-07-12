import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (hash) => {
    setOpen(false);
    if (window.location.pathname !== "/") {
      navigate("/" + hash);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-[#FDFBF7]/90 backdrop-blur-md shadow-sm py-4" : "bg-gradient-to-b from-black/30 to-transparent py-6"
      }`}
    >
      <div className="max-w-[110rem] mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link
          to="/"
          className={`serif text-2xl font-semibold tracking-tight ${scrolled ? "text-[#1A3C34]" : "text-white"}`}
        >
          {BUSINESS.name.replace("Floristería ", "")}
        </Link>

        <div className={`hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium ${scrolled ? "text-[#1A3C34]" : "text-white"}`}>
          <button onClick={() => go("#about")} className="hover:text-[#2EC4B6] transition-colors">Sobre Nosotros</button>
          <button onClick={() => go("#catalog")} className="hover:text-[#2EC4B6] transition-colors">Catálogo</button>
          <button onClick={() => go("#location")} className="hover:text-[#2EC4B6] transition-colors">Ubicación</button>
          <Link to="/disenador" className="bg-[#1A3C34] text-white px-6 py-3 rounded-full hover:bg-[#2EC4B6] transition-all">Ramo a Medida</Link>
        </div>

        <button className={`md:hidden ${scrolled ? "text-[#1A3C34]" : "text-white"}`} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#FDFBF7] px-6 py-6 flex flex-col gap-4 text-[#1A3C34] uppercase tracking-widest text-sm shadow-lg">
          <button onClick={() => go("#about")} className="text-left">Sobre Nosotros</button>
          <button onClick={() => go("#catalog")} className="text-left">Catálogo</button>
          <button onClick={() => go("#location")} className="text-left">Ubicación</button>
          <Link to="/disenador" onClick={() => setOpen(false)} className="bg-[#1A3C34] text-white px-6 py-3 rounded-full text-center">Ramo a Medida</Link>
        </div>
      )}
    </nav>
  );
}