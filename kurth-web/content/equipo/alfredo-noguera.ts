import type { Profesional } from "../types";

export const profesional: Profesional = {
  slug: "alfredo-noguera",
  nombre: "Dr. Alfredo Noguera",
  nombreCorto: "Dr. Noguera",
  especialidadPrincipal: "Cirugía Maxilofacial",
  especialidades: ["cirugia-oral"],
  credenciales: [
    "Cirujano Dentista, Universidad de los Andes",
    "Especialización en Cirugía y Traumatología Maxilofacial, Universidad de los Andes",
    "Diplomado de docencia en ciencias de la salud, Universidad de los Andes",
    "Docente Postgrado Cirugía Maxilofacial, Pontificia Universidad Católica de Chile",
  ],
  // TODO(cliente): validar bio\n  bio: "Soy el Dr. Alfredo Noguera, Cirujano Dentista de la Universidad de los Andes con especialización en Cirugía y Traumatología Maxilofacial. Además, soy docente de postgrado en la Pontificia Universidad Católica de Chile, lo que me permite brindarte atención basada en el conocimiento más actualizado.",
  foto: "/images/kurth-real/equipo/alfredo-noguera.jpg",
  iniciales: "AN",
};