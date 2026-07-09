import type { Especialidad } from "../types";

export const especialidad: Especialidad = {
  slug: "ortodoncia-invisalign",
  nombre: "Ortodoncia e Invisalign",
  plantilla: "alto-ticket",
  seo: {
    title: "Invisalign y ortodoncia en Vitacura | Clínica Kurth",
    description:
      "Endereza tu sonrisa con Invisalign o brackets. Especialista certificado y planificación digital.",
  },
  hero: {
    eyebrow: "ORTODONCIA · INVISALIGN · VITACURA",
    h1: "Endereza tu sonrisa sin brackets, sin que nadie lo note.",
    sub: "Ortodoncia invisible con el Dr. Ricardo Muñoz, especialista certificado en Invisalign. En la clínica que Vitacura confía hace más de 35 años.",
    badge: "Evaluación con escáner 3D sin costo",
  },
  tarjetaInicio: {
    beneficio: "Tu sonrisa derecha, discreta y sin que parezca tu vida.",
    icon: "aligners",
  },
  esParaTi: [
    "Te tapas la boca al reír o en las fotos.",
    "Quieres alinear tus dientes, pero no soportas la idea de brackets metálicos.",
    "Usaste ortodoncia de joven y tus dientes volvieron a moverse.",
    "Tienes reuniones, clientes y vida social — no puedes andar con 'fierros'.",
    "Buscas un cambio real, pero discreto y sin que te interrumpa la vida.",
  ],
  pasos: [
    { titulo: "Escáner 3D (sin costo)", texto: "Escaneamos tu boca en minutos, sin pastas ni moldes incómodos. Ves una simulación de tu resultado antes de empezar." },
    { titulo: "Tus alineadores a medida", texto: "Recibes una serie de alineadores transparentes hechos solo para ti. Te los pones y quitas para comer y lavarte los dientes. Los usas 22 horas al día y los cambias cada 1–2 semanas." },
    { titulo: "Tu nueva sonrisa", texto: "Vienes a controles y, en promedio, en 6 a 18 meses luces la sonrisa que querías." },
  ],
  porQueKurth: [
    { titulo: "Especialista certificado en Invisalign", texto: "El Dr. Ricardo Muñoz dirige tu tratamiento de principio a fin: no deriva, no intermedia." },
    { titulo: "+35 años en Vitacura", texto: "Una clínica con tres décadas cuidando la sonrisa de las familias del sector." },
    { titulo: "Planificación digital", texto: "Escáner 3D y simulación: ves tu resultado antes de empezar." },
    { titulo: "Clínica familiar", texto: "También ortodoncia para niños y adolescentes, con el mismo cuidado que ponemos en ti." },
  ],
  especialistas: ["ricardo-munoz"],
  financiamiento: {
    mensaje: "El valor depende de tu caso; lo conversamos claro en la evaluación, con opciones de pago.",
    chips: ["Evaluación + escáner 3D", "Cuotas", "Convenios por validar"],
    microcopy:
      "El precio depende de la duración y el tipo de alineadores. Por eso la evaluación es el primer paso: ahí tienes un valor claro y opciones reales.",
  },
  faq: [
    { q: "¿El tratamiento de ortodoncia duele?", a: "Tanto los frenillos como los alineadores pueden causar una leve presión los primeros días tras un ajuste o cambio de placa, pero es una molestia temporal a la que te adaptas rápidamente." },
    { q: "¿Cuánto tiempo dura el tratamiento?", a: "Los tratamientos con Invisalign suelen ser más rápidos, promediando de 6 a 18 meses según el caso. La ortodoncia tradicional puede extenderse entre 1 y 2 años (tiempos referenciales)." },
    { q: "¿Qué incluye la primera evaluación?", a: "Realizamos un escáner 3D de tu boca sin costo. Verás una simulación de cómo podría quedar tu sonrisa y el especialista te indicará qué tipo de ortodoncia es ideal para ti." }
  ],
  whatsappMsg: "Hola, vengo del sitio web. Quiero información sobre ortodoncia e Invisalign.",
  imagenes: {
    hero: "/images/kurth-real/invisalign-nuevo.png",
    galeria: ["/imagenes/step1-scan.png", "/imagenes/step-2-aligners.jpg", "/imagenes/step-3-smile.png"],
  },
};