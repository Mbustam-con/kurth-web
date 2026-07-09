// Tipos de toda la capa de contenido. Cada página importa su content,
// los componentes solo aceptan props con estos tipos. Cero strings en componentes.

export type Horario = { days: string; opens: string; closes: string };

export type TrustStats = { rating: string; reviewCount: string };

export type SiteData = {
  name: string;
  url: string; // sin slash final
  address: string;
  addressShort: string;
  phone: string;
  phoneRaw: string;
  email: string;
  instagram: string;
  instagramHandle: string;
  facebook: string;
  hours: Horario[];
  trust: TrustStats & { years: string; patients: string; team: string; specialties: string };
  vision: string;
  mapQuery: string;
  logoText: string;
};

export type FaqItem = { q: string; a: string };

export type Especialidad = {
  slug: string;
  nombre: string;
  plantilla: "alto-ticket" | "estandar";
  seo: { title: string; description: string };
  hero: {
    eyebrow: string;
    h1: string;
    sub: string;
    badge?: string;
    // Tratamiento visual del hero. Default "dark" (full-bleed navy/foto).
    // "warm" para especialidades con tono cálido/familiar (odontopediatría): hero claro, brand-soft.
    treatment?: "dark" | "warm";
  };
  tarjetaInicio?: { beneficio: string; icon: string };
  esParaTi?: string[];
  queTratamos?: { titulo: string; texto: string; icon: string }[];
  pasos?: { titulo: string; texto: string }[];
  porQueKurth?: { titulo: string; texto: string }[];
  especialistas: string[]; // slugs de /content/equipo
  financiamiento?: { mensaje: string; chips: string[]; microcopy: string };
  faq: FaqItem[];
  whatsappMsg: string;
  imagenes: { hero?: string; galeria?: string[]; antesDespues?: { label: string; image: string }[] };
};

export type Profesional = {
  slug: string;
  nombre: string;
  nombreCorto: string;
  especialidadPrincipal: string;
  especialidades: string[]; // slugs
  credenciales: string[];
  bio?: string;
  foto?: string;
  iniciales: string;
};

export type Testimonio = {
  text: string;
  author: string; // inicial + apellido abreviado para privacidad
  rating: number;
  date: string; // texto aproximado
  tratamiento?: string;
};