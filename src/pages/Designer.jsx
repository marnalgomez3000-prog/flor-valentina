import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BUSINESS, CATEGORIES } from "@/lib/business";

const VIBES = [
  { id: "romantico", label: "Romántico", desc: "Rosas, peonías, tonos rubor" },
  { id: "minimalista", label: "Minimalista", desc: "Líneas puras, verdes y blanco" },
  { id: "vibrante", label: "Vibrante", desc: "Color intenso y alegría" },
  { id: "silvestre", label: "Silvestre", desc: "Aspecto natural y orgánico" }
];
const BUDGETS = ["30 – 50 €", "50 – 90 €", "90 – 150 €", "+150 €"];

export default function Designer() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ occasion: "", vibe: "", budget: "" });

  const set = (key, val) => setData((d) => ({ ...d, [key]: val }));
  const next = () => setStep((s) => Math.min(s + 1, 4));
  const back = () => setStep((s) => Math.max(s - 1, 1));

  const message = `Hola, quiero diseñar un ramo a medida.%0A· Ocasión: ${data.occasion}%0A· Estilo: ${data.vibe}%0A· Presupuesto: ${data.budget}`;

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <Nav />
      <div className="pt-40 pb-32 px-6 md:px-12 max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-[#1A3C34]/60 hover:text-[#2EC4B6] mb-8"><ArrowLeft className="w-4 h-4" /> Volver al inicio</Link>
        <span className="text-[#2EC4B6] uppercase tracking-widest text-sm">Experiencia exclusiva</span>
        <h1 className="serif text-5xl md:text-6xl mt-4 mb-10">Diseña tu ramo a medida</h1>

        <div className="flex gap-2 mb-12">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className={`h-1 flex-1 rounded-full transition-all ${s <= step ? "bg-[#2EC4B6]" : "bg-[#1A3C34]/10"}`} />
          ))}
        </div>

        {step === 1 && (
          <Step title="¿Cuál es la ocasión?">
            <div className="grid grid-cols-2 gap-4">
              {CATEGORIES.map((c) => (
                <Option key={c.slug} active={data.occasion === c.name} onClick={() => { set("occasion", c.name); next(); }} title={c.name} desc={c.desc} />
              ))}
            </div>
          </Step>
        )}

        {step === 2 && (
          <Step title="Elige un estilo">
            <div className="grid grid-cols-2 gap-4">
              {VIBES.map((v) => (
                <Option key={v.id} active={data.vibe === v.label} onClick={() => { set("vibe", v.label); next(); }} title={v.label} desc={v.desc} />
              ))}
            </div>
          </Step>
        )}

        {step === 3 && (
          <Step title="¿Cuál es tu presupuesto?">
            <div className="grid grid-cols-2 gap-4">
              {BUDGETS.map((b) => (
                <Option key={b} active={data.budget === b} onClick={() => { set("budget", b); next(); }} title={b} />
              ))}
            </div>
          </Step>
        )}

        {step === 4 && (
          <Step title="Tu ramo ideal">
            <div className="bg-white rounded-2xl p-8 border border-[#1A3C34]/10 space-y-4 mb-8">
              <Summary label="Ocasión" value={data.occasion} />
              <Summary label="Estilo" value={data.vibe} />
              <Summary label="Presupuesto" value={data.budget} />
            </div>
            <p className="text-[#1A3C34]/60 mb-6">Envíanos tu selección y nuestra maestra florista creará una propuesta personalizada para ti.</p>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#1A3C34] text-white py-4 rounded-full hover:bg-[#2EC4B6] transition-all text-sm uppercase tracking-widest"
            >
              <MessageCircle className="w-4 h-4" /> Enviar propuesta por WhatsApp
            </a>
          </Step>
        )}

        {step > 1 && (
          <button onClick={back} className="mt-8 text-sm text-[#1A3C34]/60 hover:text-[#2EC4B6]">← Paso anterior</button>
        )}
      </div>
      <Footer />
    </div>
  );
}

function Step({ title, children }) {
  return (
    <div>
      <h2 className="serif text-3xl mb-6">{title}</h2>
      {children}
    </div>
  );
}

function Option({ active, onClick, title, desc }) {
  return (
    <button
      onClick={onClick}
      className={`text-left p-6 rounded-2xl border transition-all ${active ? "border-[#2EC4B6] bg-[#2EC4B6]/5" : "border-[#1A3C34]/10 hover:border-[#2EC4B6]/50 bg-white"}`}
    >
      <div className="flex items-center justify-between">
        <span className="serif text-xl">{title}</span>
        {active && <Check className="w-5 h-5 text-[#2EC4B6]" />}
      </div>
      {desc && <p className="text-sm text-[#1A3C34]/50 mt-1">{desc}</p>}
    </button>
  );
}

function Summary({ label, value }) {
  return (
    <div className="flex justify-between border-b border-[#1A3C34]/5 pb-3">
      <span className="text-[#1A3C34]/50 uppercase tracking-widest text-xs">{label}</span>
      <span className="serif text-lg">{value}</span>
    </div>
  );
}