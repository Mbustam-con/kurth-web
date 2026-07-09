import type { Profesional } from "../types";

export const profesional: Profesional = {
  slug: "christopher-fleet",
  nombre: "Dr. Christopher Fleet",
  nombreCorto: "Dr. Fleet",
  especialidadPrincipal: "Periodoncista",
  especialidades: ["periodoncia", "implantes-dentales"],
  credenciales: [
    "Cirujano Dentista, Universidad de Chile",
    "Magíster en Odontología",
    "Especialista en Periodoncia e Implantología Oral, Universidad Andrés Bello",
    "Miembro de la Sociedad de Periodoncia de Chile (SPCH)",
  ],
  // TODO(cliente): validar bio\n  bio: "Soy el Dr. Christopher Fleet, Cirujano Dentista de la Universidad de Chile y especialista en Periodoncia e Implantología Oral por la Universidad Andrés Bello. Como miembro de la Sociedad de Periodoncia de Chile, estoy comprometido con recuperar y proteger la salud estructural de tu sonrisa.",
  foto: "/images/kurth-real/equipo/christopher-fleet.jpg",
  iniciales: "CF",
};