import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { MapPin, Clock, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { BUSINESS } from "@/lib/business";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const icon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

export default function MapSection() {
  return (
    <section id="location" className="max-w-[110rem] mx-auto px-6 md:px-12 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
      <Reveal className="flex flex-col justify-center">
        <span className="text-[#2EC4B6] font-semibold uppercase tracking-widest text-sm">Visítanos</span>
        <h2 className="serif text-4xl md:text-6xl mt-6 mb-10 leading-tight">Encuéntranos en Zaragoza</h2>

        <div className="space-y-6">
          <div className="flex gap-4">
            <MapPin className="w-6 h-6 text-[#2EC4B6] shrink-0 mt-1" />
            <p className="text-[#1A3C34]/80">{BUSINESS.address}</p>
          </div>
          <div className="flex gap-4">
            <Phone className="w-6 h-6 text-[#2EC4B6] shrink-0 mt-1" />
            <a href={`tel:${BUSINESS.phoneRaw}`} className="text-[#1A3C34]/80 hover:text-[#2EC4B6]">{BUSINESS.phone}</a>
          </div>
          <div className="flex gap-4">
            <Clock className="w-6 h-6 text-[#2EC4B6] shrink-0 mt-1" />
            <ul className="text-[#1A3C34]/80 space-y-1">
              {BUSINESS.hours.map((h) => (
                <li key={h.day} className="flex gap-4 text-sm">
                  <span className="w-24 font-medium">{h.day}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <a
          href={BUSINESS.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block self-start bg-[#1A3C34] text-white px-8 py-4 rounded-full hover:bg-[#2EC4B6] transition-all text-sm uppercase tracking-widest"
        >
          Cómo llegar
        </a>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="h-[400px] lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg">
          <MapContainer center={[BUSINESS.lat, BUSINESS.lng]} zoom={16} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[BUSINESS.lat, BUSINESS.lng]} icon={icon}>
              <Popup>{BUSINESS.name}</Popup>
            </Marker>
          </MapContainer>
        </div>
      </Reveal>
    </section>
  );
}