import type { Profesional } from "../types";

export const profesional: Profesional = {
  slug: "taly-lopez",
  nombre: "Dra. Taly López",
  nombreCorto: "Dra. López",
  especialidadPrincipal: "Odontología General",
  especialidades: ["odontologia-general"],
  credenciales: [
    "Cirujano Dentista, Pontificia Universidad Católica de Chile",
    "Experiencia trabajando en Universidad Hebrea de Jerusalén, Israel",
    "Cursando postgrado de Ortodoncia y Ortopedia Dentomaxilofacial, Universidad de los Andes",
  ],
  // TODO(cliente): validar bio\n  bio: "Soy la Dra. Taly López, Cirujano Dentista de la Pontificia Universidad Católica de Chile, con experiencia internacional en la Universidad Hebrea de Jerusalén. Actualmente me especializo en Ortodoncia en la Universidad de los Andes para brindarte siempre el mejor cuidado general y ortodóncico.",
  foto: "/images/kurth-real/equipo/taly-lopez.jpg",
  iniciales: "TL",
};