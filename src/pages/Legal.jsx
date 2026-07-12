import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BUSINESS } from "@/lib/business";

const CONTENT = {
  privacidad: {
    title: "Política de Privacidad",
    body: [
      "En cumplimiento del Reglamento General de Protección de Datos (RGPD) y la LOPDGDD, informamos que los datos personales facilitados a través de este sitio web serán tratados por Floristería Valentina con la finalidad de gestionar consultas, pedidos y comunicaciones comerciales.",
      "Los datos no se cederán a terceros salvo obligación legal. El usuario puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a " + BUSINESS.email + ".",
      "Conservaremos los datos únicamente durante el tiempo necesario para cumplir con la finalidad para la que fueron recabados."
    ]
  },
  cookies: {
    title: "Política de Cookies",
    body: [
      "Este sitio web utiliza cookies propias y de terceros para mejorar la experiencia de navegación y analizar el uso del sitio.",
      "Las cookies técnicas son necesarias para el funcionamiento del sitio. Las cookies analíticas nos permiten conocer cómo interactúan los usuarios con el contenido.",
      "Puede configurar o rechazar el uso de cookies desde la configuración de su navegador en cualquier momento."
    ]
  },
  "aviso-legal": {
    title: "Aviso Legal",
    body: [
      "Titular: Floristería Valentina. Domicilio: " + BUSINESS.address + ". Teléfono: " + BUSINESS.phone + ". Email: " + BUSINESS.email + ".",
      "El acceso y uso de este sitio web atribuye la condición de usuario y supone la aceptación de las presentes condiciones.",
      "Todos los contenidos (textos, imágenes, diseño) son propiedad de Floristería Valentina o cuenta con la debida autorización para su uso, quedando prohibida su reproducción sin consentimiento expreso."
    ]
  }
};

export default function Legal() {
  const { doc } = useParams();
  const content = CONTENT[doc] || CONTENT.privacidad;

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <Nav />
      <div className="pt-40 pb-32 px-6 md:px-12 max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-[#1A3C34]/60 hover:text-[#2EC4B6] mb-8"><ArrowLeft className="w-4 h-4" /> Volver al inicio</Link>
        <h1 className="serif text-5xl mb-10">{content.title}</h1>
        <div className="space-y-6 text-[#1A3C34]/75 leading-relaxed">
          {content.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
      <Footer />
    </div>
  );
}