import type { Profesional } from "../types";

export const profesional: Profesional = {
  slug: "juan-jose-palma",
  nombre: "Dr. Juan José Palma",
  nombreCorto: "Dr. Palma",
  especialidadPrincipal: "Implantología Bucomaxilofacial",
  especialidades: ["implantes-dentales", "cirugia-oral"],
  credenciales: [
    "Cirujano Dentista, Universidad Mayor",
    "Especialista en Implantología Bucomaxilofacial, Universidad del Desarrollo",
  ],
  // TODO(cliente): validar bio\n  bio: "Soy el Dr. Juan José Palma, especialista en Implantología Bucomaxilofacial de la Universidad del Desarrollo. Mi misión es devolverte la seguridad al masticar y sonreír, utilizando técnicas avanzadas para reponer los dientes que has perdido.",
  foto: "/images/kurth-real/equipo/juan-jose-palma.jpg",
  iniciales: "JP",
};