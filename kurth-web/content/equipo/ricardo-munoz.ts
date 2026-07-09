import type { Profesional } from "../types";

export const profesional: Profesional = {
  slug: "ricardo-munoz",
  nombre: "Dr. Ricardo Muñoz",
  nombreCorto: "Dr. Muñoz",
  especialidadPrincipal: "Ortodoncista",
  especialidades: ["ortodoncia-invisalign", "trastornos-temporomandibulares"],
  credenciales: [
    "Cirujano Dentista, Universidad de Chile",
    "Especialista en Ortodoncia y Ortopedia Dentomaxilar, U. Mayor",
    "Director del Programa de Especialización en Ortodoncia y Ortopedia Dentomaxilar, Universidad Mayor",
    "Certificación en Alineadores Invisalign",
    "Diplomado en Oclusión y Trastornos Témporomandibulares, U. de Chile",
    "Honorary Fellow de la Academy of Dentistry International (ADI)",
    "Magíster en Educación Superior, U. Mayor",
  ],
  // TODO(cliente): validar bio\n  bio: "Soy el Dr. Ricardo Muñoz, especialista en Ortodoncia y Trastornos Témporomandibulares por la Universidad de Chile. Con certificación en Invisalign y como Director del Programa de Ortodoncia de la Universidad Mayor, diseño tratamientos personalizados para alinear tu sonrisa con la máxima precisión.",
  foto: "/images/kurth-real/equipo/ricardo-munoz.jpg",
  iniciales: "RM",
};