import type { Profesional } from "../types";

// El Wix la titula "Dra. Jose Castro"; el pie del sitio dice "Josefina Castro".
// Mantenemos el nombre tal cual aparece en la ficha del Wix para no desinformar.
export const profesional: Profesional = {
  slug: "jose-castro",
  nombre: "Dra. Josefina Castro",
  nombreCorto: "Dra. Castro",
  especialidadPrincipal: "Periodoncia",
  especialidades: ["periodoncia"],
  credenciales: [
    "Cirujano Dentista, Universidad de los Andes",
    "Especialista en Periodoncia, Universidad Finis Terrae",
  ],
  // TODO(cliente): validar bio\n  bio: "Soy la Dra. Josefina Castro, Cirujano Dentista de la Universidad de los Andes y especialista en Periodoncia por la Universidad Finis Terrae. Me dedico a devolverle la salud a tus encías con un enfoque preventivo y tratamientos que protegen tu sonrisa a largo plazo.",
  foto: "/images/kurth-real/equipo/jose-castro.jpg",
  iniciales: "JC",
};