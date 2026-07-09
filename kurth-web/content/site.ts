import type { SiteData } from "./types";

export const site: SiteData = {
  name: "Clínica Odontológica Kurth",
  url: "https://clinicakurth.cl",
  address: "Av. Pdte. Kennedy Lateral 7120, Oficina 101, Vitacura, Santiago",
  addressShort: "Av. Kennedy Lateral 7120, Of. 101 · Vitacura",
  phone: "+56 9 9438 4362",
  phoneRaw: "+56994384362",
  email: "clinicakurth@gmail.com",
  instagram: "https://www.instagram.com/clinica.kurth",
  instagramHandle: "@clinica.kurth",
  facebook: "https://www.facebook.com/clinicakurth",
  hours: [
    // ⚠️ VALIDAR horario oficial con la clínica
    { days: "Lunes a Jueves", opens: "09:00", closes: "19:30" },
    { days: "Viernes", opens: "09:00", closes: "18:30" },
    { days: "Sábado", opens: "09:30", closes: "13:00" },
  ],
  trust: { rating: "5,0", reviewCount: "243", years: "+35", patients: "+3.000", team: "13", specialties: "10" },
  vision: "Ser la primera elección en salud oral para pacientes y su grupo familiar",
  mapQuery: "Clínica Odontológica Kurth Kennedy Lateral 7120 Vitacura",
  logoText: "Clínica Kurth",
};