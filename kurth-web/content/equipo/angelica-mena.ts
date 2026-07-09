import type { Profesional } from "../types";

export const profesional: Profesional = {
  slug: "angelica-mena",
  nombre: "Dra. Angélica Mena",
  nombreCorto: "Dra. Mena",
  especialidadPrincipal: "Estética",
  especialidades: ["estetica-dental", "odontopediatria"],
  credenciales: [
    "Cirujano Dentista, Universidad de Chile",
    "Especialidad en Odontopediatría, Universidad de Chile",
    "Especialidad en Armonización Orofacial",
  ],
  // TODO(cliente): validar bio\n  bio: "Soy la Dra. Angélica Mena, Cirujano Dentista de la Universidad de Chile con especialidad en Odontopediatría y Armonización Orofacial. Me dedico a cuidar la sonrisa de los más pequeños y a realzar la estética de mis pacientes con dedicación y calidez.",
  foto: "/images/kurth-real/equipo/angelica-mena.jpg",
  iniciales: "AM",
};