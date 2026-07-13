// Datos del negocio — extraídos de Google Maps. Editables en un solo lugar.
const image = (name) => `${import.meta.env.BASE_URL}images/${name}`;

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
  { slug: "cumpleanos", name: "Cumpleaños", desc: "Explosiones de color para celebrar la vida.", image: image("cumpleanos.jpg") },
  { slug: "bodas", name: "Bodas", desc: "Composiciones que sellan promesas eternas.", image: image("bodas.jpg") },
  { slug: "novias", name: "Novias", desc: "Ramos delicados hechos para el gran día.", image: image("novias.jpg") },
  { slug: "condolencias", name: "Condolencias", desc: "Homenajes serenos y dignos de recuerdo.", image: image("condolencias.jpg") },
  { slug: "eventos", name: "Eventos", desc: "Ambientaciones florales para momentos únicos.", image: image("eventos.jpg") }
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));

export const HERO_IMAGE = image("hero.jpg");
export const ABOUT_IMAGE = image("about.jpg");
export const DESIGNER_IMAGE = image("designer.jpg");
