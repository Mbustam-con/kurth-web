import type { Especialidad } from "../types";
import { especialidad as ortodonciaInvisalign } from "./ortodoncia-invisalign";
import { especialidad as implantesDentales } from "./implantes-dentales";
import { especialidad as esteticaDental } from "./estetica-dental";
import { especialidad as rehabilitacionOral } from "./rehabilitacion-oral";
import { especialidad as odontopediatria } from "./odontopediatria";
import { especialidad as odontologiaGeneral } from "./odontologia-general";
import { especialidad as periodoncia } from "./periodoncia";
import { especialidad as endodoncia } from "./endodoncia";
import { especialidad as cirugiaOral } from "./cirugia-oral";
import { especialidad as trastornosTemporomandibulares } from "./trastornos-temporomandibulares";

export const especialidades: Especialidad[] = [
  ortodonciaInvisalign,
  implantesDentales,
  esteticaDental,
  rehabilitacionOral,
  odontopediatria,
  odontologiaGeneral,
  periodoncia,
  endodoncia,
  cirugiaOral,
  trastornosTemporomandibulares,
];

export function getEspecialidad(slug: string): Especialidad | undefined {
  return especialidades.find((e) => e.slug === slug);
}

// Las 4 alto ticket salen primero en el menú y el inicio.
export const especialidadesAltoTicket = especialidades.filter((e) => e.plantilla === "alto-ticket");
export const especialidadesEstandar = especialidades.filter((e) => e.plantilla === "estandar");