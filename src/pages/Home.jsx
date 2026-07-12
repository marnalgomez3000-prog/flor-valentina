import React, { useEffect } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CategoryGrid from "@/components/CategoryGrid";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    if (window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 200);
    }
  }, []);

  return (
    <div className="bg-[#FDFBF7]">
      <Nav />
      <Hero />
      <About />
      <CategoryGrid />
      <MapSection />
      <Footer />
    </div>
  );
}