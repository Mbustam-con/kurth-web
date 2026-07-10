import type { Especialidad } from "../types";

export const especialidad: Especialidad = {
  slug: "estetica-dental",
  nombre: "Estética dental",
  plantilla: "alto-ticket",
  seo: {
    title: "Estética dental en Vitacura | Carillas y diseño de sonrisa — Clínica Kurth",
    description:
      "Carillas, blanqueamiento y diseño de sonrisa natural en Vitacura. Criterio clínico primero.",
  },
  hero: {
    eyebrow: "ESTÉTICA DENTAL · VITACURA",
    h1: "Tu sonrisa, versión descansada y natural.",
    sub: "Carillas, blanqueamiento y diseño de sonrisa con criterio clínico primero: nadie tiene que notar que hiciste algo, solo que te ves increíble.",
  },
  tarjetaInicio: { beneficio: "Una sonrisa natural, no una sonrisa nueva.", icon: "smile" },
  esParaTi: [
    "Te gusta tu sonrisa pero algo te incomoda: color, forma, algún diente torcido o desgastado.",
    "Tienes sensibilidad y el blanqueamiento de farmacia no te sienta bien.",
    "Te propusieron carillas blancas que se veían obvias y quedaste con dudas.",
    "Bordes desgastados te hacen ver mayor de lo que eres.",
    "Quieres verte con la cara más descansada en las fotos, sin resultados que se noten falsos.",
  ],
  pasos: [
    { titulo: "Diagnóstico de tu sonrisa", texto: "Vemos forma, color y proporción de tu cara. Definimos juntos qué cambiar y qué dejar intacto." },
    { titulo: "Diseño digital previo", texto: "Proyectamos tu sonrisa nueva en una foto antes de tocar nada. Si te gusta, partimos. Si no, ajustamos." },
    { titulo: "Procedimiento final", texto: "Blanqueamiento, carillas o retoques. Mínimamente invasivo. Lo justo para verte bien sin sacrificar tu diente sano." },
  ],
  porQueKurth: [
    { titulo: "Natural sobre perfecto", texto: "Criterio clínico: no buscamos dientes irreales. Tu sonrisa, en su mejor versión." },
    { titulo: "Especialistas en estética y rehabilitación", texto: "El trabajo serio combina estética con función: oclusión, encías, duración a largo plazo." },
    { titulo: "Diseño previo sin sorpresas", texto: "Ves la sonrisa nueva en una foto antes de empezar — y se ajusta hasta que te guste." },
    { titulo: "+35 años", texto: "Cuidado de familia: un resultado te dura años, no meses." },
  ],
  especialistas: ["jose-eugenio-figueroa", "paula-duena", "angelica-mena"],
  financiamiento: {
    mensaje: "El valor depende de cuántas piezas intervenir y el tipo de procedimiento; te lo decimos claro en la evaluación.",
    chips: ["Evaluación", "Cuotas", "Convenios por validar"],
    microcopy: "Cada sonrisa es distinta — por eso el diseño previo es el primer paso, y el presupuesto va atado al caso que veas.",
  },
  faq: [
    { q: "¿Los tratamientos estéticos dañan mis dientes?", a: "Nuestro enfoque es mínimamente invasivo. Usamos materiales y técnicas diseñadas para proteger la estructura natural de tu diente mientras mejoramos su apariencia." },
    { q: "¿Cuánto toma ver los resultados?", a: "Un blanqueamiento puede mostrar resultados en un par de semanas, mientras que un diseño con carillas o resinas puede tomar entre 2 a 4 sesiones dependiendo de la complejidad (tiempos referenciales)." },
    { q: "¿Qué haremos en la primera cita de estética?", a: "Escucharemos lo que buscas, tomaremos fotografías de tu sonrisa y evaluaremos la salud de tus encías y dientes para asegurarnos de construir sobre una base sana." }
  ],
  whatsappMsg: "Hola, me interesa agendar una evaluación para estética dental (diseño de sonrisa).",
  imagenes: { hero: "/images/esp/estetica-dental.png", galeria: undefined },
};