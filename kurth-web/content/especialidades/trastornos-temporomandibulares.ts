import type { Especialidad } from "../types";

export const especialidad: Especialidad = {
  slug: "trastornos-temporomandibulares",
  nombre: "Trastornos témporomandibulares (TTM)",
  plantilla: "estandar",
  seo: {
    title: "Trastornos témporomandibulares (TTM) y bruxismo en Vitacura | Clínica Kurth",
    description:
      "Dolor de mandíbula, clics, bruxismo y cefalea suelen tener una causa dental. Diagnóstico y plan con especialista en TTM.",
  },
  hero: {
    eyebrow: "TTM Y BRUXISMO · VITACURA",
    h1: "Esa mandíbula que duele casi nunca es solo cansancio.",
    sub: "Clics al abrir la boca, bruxismo nocturno, cefalea al despertar. La mayoría no sabe que esto se trata en el dentista. Hay diagnóstico y plan.",
  },
  tarjetaInicio: { beneficio: "Dolor y clics de mandíbula que sí tienen tratamiento.", icon: "info" },
  queTratamos: [
    { titulo: "Bruxismo", texto: "Rechinado nocturno que desgasta dientes y fatiga el músculo. Tratamos causa y consecuencias.", icon: "shield-check" },
    { titulo: "Dolor y clics", texto: "Articulación temporomandibular inflamada que duele o cruje. Encontramos la causa y te damos un plan.", icon: "heart" },
    { titulo: "Cefalea y cervical", texto: "Muchos dolores de cabeza recurrentes vienen de la mordida. Lo evaluamos antes de normalizarlos.", icon: "bolt" },
    { titulo: "Placas de descanso", texto: "Cuando conviene, diseñamos placa a medida; cuando hace falta más, un plan integral.", icon: "aligners" },
  ],
  pasos: [
    { titulo: "Diagnóstico", texto: "Palpamos músculos, evaluamos mordida y articulación. Muchas veces basta con registros simples para entender." },
    { titulo: "Plan", texto: "De placas de descanso a ajuste de mordida, en raras ocasiones a cirugía. Te explicamos el camino correcto para ti." },
    { titulo: "Control y mantención", texto: "Cambios en mordida, relajación de músculo y sueño. Se controla y ajusta, no se receta y se olvida." },
  ],
  especialistas: ["ricardo-munoz", "catalina-vial"],
  faq: [
    { q: "¿Cómo sé si aprieto los dientes (bruxismo)?", a: "Suele manifestarse con dientes desgastados, dolores de cabeza al despertar, o tensión y dolor en los músculos de la cara y el cuello." },
    { q: "¿El uso de plano de relajación elimina el bruxismo?", a: "El plano no cura el hábito, pero es fundamental para proteger tus dientes del desgaste y para relajar la musculatura, disminuyendo los dolores." },
    { q: "¿Qué hacemos en la primera evaluación de TTM?", a: "Evaluaremos tu musculatura facial, cuello, la articulación de la mandíbula y signos de desgaste dental para encontrar la causa del problema y trazar un plan." }
  ],
  whatsappMsg: "Hola, me gustaría agendar una evaluación por bruxismo / dolor mandibular.",
  imagenes: { hero: "/images/esp/trastornos-temporomandibulares.png" },
};