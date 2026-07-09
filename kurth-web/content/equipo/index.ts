import type { Profesional } from "../types";
import { profesional as isabelKurth } from "./isabel-kurth";
import { profesional as ricardoMunoz } from "./ricardo-munoz";
import { profesional as joseEugenioFigueroa } from "./jose-eugenio-figueroa";
import { profesional as javieraHosiasson } from "./javiera-hosiasson";
import { profesional as alfredoNoguera } from "./alfredo-noguera";
import { profesional as joseCastro } from "./jose-castro";
import { profesional as talyLopez } from "./taly-lopez";
import { profesional as juanJosePalma } from "./juan-jose-palma";
import { profesional as paulaDuena } from "./paula-duena";
import { profesional as angelicaMena } from "./angelica-mena";
import { profesional as christopherFleet } from "./christopher-fleet";
import { profesional as manuelConcha } from "./manuel-concha";
import { profesional as catalinaVial } from "./catalina-vial";
import { especialidadesAltoTicket } from "../especialidades";

// 13 profesionales, todos extraídos de clinicakurth.cl (sección "Nuestro Equipo").
// Los datos son los publicados por la clínica en su web actual.
export const equipo: Profesional[] = [
  isabelKurth,
  ricardoMunoz,
  joseEugenioFigueroa,
  javieraHosiasson,
  alfredoNoguera,
  joseCastro,
  talyLopez,
  juanJosePalma,
  paulaDuena,
  angelicaMena,
  christopherFleet,
  manuelConcha,
  catalinaVial,
];

export function getProfesional(slug: string): Profesional | undefined {
  return equipo.find((p) => p.slug === slug);
}

export function especialistasPorEspecialidad(slugEsp: string): Profesional[] {
  return equipo.filter((p) => p.especialidades.includes(slugEsp));
}

// Para el footer: las 4 especialidades top (las alto ticket).
export function specialistEspecialidadesTop() {
  return especialidadesAltoTicket;
}