import type { Especialidad } from "../types";

export const especialidad: Especialidad = {
  slug: "rehabilitacion-oral",
  nombre: "Rehabilitación oral",
  plantilla: "alto-ticket",
  seo: {
    title: "Rehabilitación oral en Vitacura | Casos complejos — Clínica Kurth",
    description:
      "Recupera tu boca cuando falta más de un diente o aparecen desgaste o mordida deteriorada. Diagnóstico integral y 13 especialistas coordinados en Vitacura.",
  },
  hero: {
    eyebrow: "REHABILITACIÓN ORAL · VITACURA",
    h1: "Recuperar tu sonrisa cuando el caso es complejo.",
    sub: "Casos de desgaste, mordida deteriorada o varios dientes perdidos: un diagnóstico integral y los 13 especialistas coordinados en una sola clínica.",
  },
  tarjetaInicio: { beneficio: "Cuando el caso es complejo, aquí se resuelve todo en un solo equipo.", icon: "users" },
  esParaTi: [
    "El desgaste te ha cambiado la cara y la sonrisa.",
    "Tienes varios dientes comprometidos y nadie te ha dado un plan que conecte todo.",
    "Te falta más de un diente y te han ofrecido parches sueltos.",
    "Tu mordida no cierra bien y te cansas al masticar.",
    "Bruxismo severo y quieres proteger tu inversión.",
  ],
  pasos: [
    { titulo: "Diagnóstico integral", texto: "Vemos fotos, modelo de estudio y mordida. Identificamos por qué pasaron las cosas, no solo qué arreglar." },
    { titulo: "Plan integrado", texto: "Un solo plan que conecta lo que necesitas: encías, implantes, coronas, oclusión. Sin ir y volver." },
    { titulo: "Rehabilitación y control", texto: "Ejecutamos fase a fase; al final no solo te devolvemos dientes, te devolvemos masticar, hablar y reír sin pensar." },
  ],
  porQueKurth: [
    { titulo: "13 especialistas en una clínica", texto: "Periodoncista, implantólogo, endodoncista, rehabilitador y ortodoncista trabajando coordinados: no te derivamos afuera." },
    { titulo: "Visión integral, no parches", texto: "Entendemos el por qué antes de tocar nada. Esto protege tu inversión a largo plazo." },
    { titulo: "+35 años", texto: "Casos complejos resueltos por especialistas que se conocen hace décadas." },
    { titulo: "Planificación digital", texto: "Ves la mordida final, la arcada nueva y el resultado antes de empezar." },
  ],
  especialistas: ["jose-eugenio-figueroa", "paula-duena"],
  financiamiento: {
    mensaje: "Caso complejo significa plan por fases. Lo conversamos claro, con prioridades y opciones de pago.",
    chips: ["Evaluación", "Plan por fases", "Cuotas"],
    microcopy: "Una rehabilitación no se presupuesta en WhatsApp. La evaluación nos define tiempos, prioridades y valor real.",
  },
  faq: [
    { q: "¿Es doloroso un tratamiento de rehabilitación?", a: "Todos los procedimientos se hacen con anestesia y cuidando tu comodidad. Si hay sensibilidad post-atención, se maneja de forma sencilla con indicaciones claras." },
    { q: "¿Cuánto toma rehabilitar un caso complejo?", a: "Al ser tratamientos integrales, se dividen en fases que pueden ir desde algunas semanas hasta varios meses si incluyen implantes y ortodoncia previa (tiempos referenciales)." },
    { q: "¿En qué consiste la primera evaluación?", a: "Tomaremos fotos, revisaremos tu mordida, el estado de tus dientes actuales y cómo funciona tu articulación para diseñar un plan predecible y completo." }
  ],
  whatsappMsg: "Hola, vengo del sitio web. Quiero información sobre rehabilitación oral.",
  imagenes: { hero: "/images/esp/rehabilitacion-oral.jpg", galeria: undefined },
};