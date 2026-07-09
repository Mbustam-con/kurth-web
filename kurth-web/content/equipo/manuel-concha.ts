import type { Profesional } from "../types";

export const profesional: Profesional = {
  slug: "manuel-concha",
  nombre: "Dr. Manuel Concha",
  nombreCorto: "Dr. Concha",
  especialidadPrincipal: "Periodoncista",
  especialidades: ["periodoncia", "implantes-dentales"],
  credenciales: [
    "Cirujano Dentista, Universidad de Concepción",
    "Especialista en Periodoncia, Universidad de Chile",
    "Miembro de la Sociedad Chilena de Periodoncia y de International Team for Implantology",
  ],
  // TODO(cliente): validar bio\n  bio: "Soy el Dr. Manuel Concha, Cirujano Dentista de la Universidad de Concepción y especialista en Periodoncia de la Universidad de Chile. Como miembro activo de la Sociedad Chilena de Periodoncia y del International Team for Implantology, ofrezco soluciones integrales para tus encías e implantes.",
  foto: "/images/kurth-real/equipo/manuel-concha.jpg",
  iniciales: "MC",
};