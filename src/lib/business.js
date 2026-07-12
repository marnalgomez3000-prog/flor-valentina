const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

// Datos del negocio — extraídos de Google Maps. Editables en un solo lugar.
export const BUSINESS = {
  name: "Floristería Valentina",
  tagline: "Arte botánico vivo",
  established: "Zaragoza",
  rating: 4.5,
  address: "C.Com Los Porches del Audiorama, Pl. del Emperador Carlos, 8, 50009 Zaragoza, España",
  phone: "+34 976 56 32 23",
  phoneRaw: "+34976563223",
  email: "hola@floristeriavalentina.es",
  whatsapp: "34976563223",
  mapsUrl: "https://maps.app.goo.gl/xV5EsHN1JHQWu2zz9",
  // Coordenadas aproximadas (Pl. del Emperador Carlos, Zaragoza)
  lat: 41.6295,
  lng: -0.8875,
  hours: [
    { day: "Lunes", time: "9:30 – 13:30, 17:00 – 20:30" },
    { day: "Martes", time: "9:30 – 13:30, 17:00 – 20:30" },
    { day: "Miércoles", time: "9:30 – 13:30, 17:00 – 20:30" },
    { day: "Jueves", time: "9:30 – 13:30, 17:00 – 20:30" },
    { day: "Viernes", time: "9:30 – 13:30, 17:00 – 20:30" },
    { day: "Sábado", time: "10:00 – 13:30" },
    { day: "Domingo", time: "Cerrado" }
  ],
  owner: {
    name: "Valentina",
    role: "Maestra florista y fundadora",
    bio: "Con más de tres décadas cultivando la belleza efímera, Valentina fundó este estudio con una convicción: cada flor cuenta una historia. Su obsesión por las especies raras y el abastecimiento sostenible ha convertido a la floristería en un referente de Zaragoza."
  }
};

export const CATEGORIES = [
  { slug: "cumpleanos", name: "Cumpleaños", desc: "Explosiones de color para celebrar la vida.", image: "https://media.db.com/images/public/6a522880ec4e9c2403d4fbb3/5b0ac0366_generated_d9b7f047.png" },
  { slug: "bodas", name: "Bodas", desc: "Composiciones que sellan promesas eternas.", image: "https://media.db.com/images/public/6a522880ec4e9c2403d4fbb3/9068c3594_generated_24218728.png" },
  { slug: "novias", name: "Novias", desc: "Ramos delicados hechos para el gran día.", image: "https://media.db.com/images/public/6a522880ec4e9c2403d4fbb3/314dcbe3c_generated_e2ca4596.png" },
  { slug: "condolencias", name: "Condolencias", desc: "Homenajes serenos y dignos de recuerdo.", image: "https://media.db.com/images/public/6a522880ec4e9c2403d4fbb3/535cf69dd_generated_f14c818e.png" },
  { slug: "eventos", name: "Eventos", desc: "Ambientaciones florales para momentos únicos.", image: "https://media.db.com/images/public/6a522880ec4e9c2403d4fbb3/b8d29840a_generated_0fc93ba3.png" }
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));

export const HERO_IMAGE = "https://media.db.com/images/public/6a522880ec4e9c2403d4fbb3/652d4c033_generated_70a0fd97.png";
export const ABOUT_IMAGE = "https://media.db.com/images/public/6a522880ec4e9c2403d4fbb3/19ff6b66d_generated_871e862e.png";
export const DESIGNER_IMAGE = "https://media.db.com/images/public/6a522880ec4e9c2403d4fbb3/a60a68547_generated_666edd9f.png";