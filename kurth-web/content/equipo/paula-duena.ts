import type { Profesional } from "../types";

export const profesional: Profesional = {
  slug: "paula-duena",
  nombre: "Dra. Paula Dueña",
  nombreCorto: "Dra. Dueña",
  especialidadPrincipal: "Rehabilitación Oral",
  especialidades: ["rehabilitacion-oral", "estetica-dental"],
  credenciales: [
    "Cirujano Dentista, Universidad del Desarrollo",
    "Diplomado en Odontología Estética y Adhesiva, Universidad Finis Terrae",
    "Epecialidad de Rehabilitación Oral, Universidad Finis Terrae",
  ],
  // TODO(cliente): validar bio\n  bio: "Soy la Dra. Paula Dueña, especialista en Rehabilitación Oral y Odontología Estética de la Universidad Finis Terrae. Trabajo con dedicación para recuperar casos complejos, devolviendo la estética y la correcta función a cada uno de mis pacientes.",
  foto: "/images/kurth-real/equipo/paula-duena.jpg",
  iniciales: "PD",
};