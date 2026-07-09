import type { Profesional } from "../types";

export const profesional: Profesional = {
  slug: "isabel-kurth",
  nombre: "Dra. Isabel Kurth",
  nombreCorto: "Dra. Kurth",
  especialidadPrincipal: "Odontopediatría",
  especialidades: ["odontopediatria"],
  credenciales: [
    "Cirujano Dentista, Universidad de Chile",
    "Especialista en Odontopediatría, Universidad de Chile",
    "Miembro de la Sociedad de Odontopediatría",
  ],
  // TODO(cliente): validar bio\n  bio: "Soy la Dra. Isabel Kurth, Cirujano Dentista de la Universidad de Chile especializada en Odontopediatría. Mi prioridad es que cada visita sea una experiencia tranquila y positiva para los niños, cuidando su salud dental desde los primeros años.",
  foto: "/images/kurth-real/equipo/isabel-kurth.jpg",
  iniciales: "IK",
};