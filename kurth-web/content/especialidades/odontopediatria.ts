import type { Especialidad } from "../types";

export const especialidad: Especialidad = {
  slug: "odontopediatria",
  nombre: "Odontopediatría",
  plantilla: "estandar",
  seo: {
    title: "Odontopediatría en Vitacura | Dentistas para niños — Clínica Kurth",
    description:
      "El dentista al que tus hijos van a querer volver. Paciencia, prevención y un equipo que conoce a tu familia por su nombre.",
  },
  hero: {
    eyebrow: "ODONTOPEDIATRÍA · VITACURA",
    h1: "El dentista al que tus hijos van a querer volver.",
    sub: "Paciencia, juego y prevención en cada visita. Nos conocen por llevar a los niños sin miedo: esa misma calma la recibe tu hijo hoy.",
    treatment: "warm",
  },
  tarjetaInicio: { beneficio: "Niños felices que vuelven sin miedo al dentista.", icon: "smile" },
  queTratamos: [
    { titulo: "Primera visita sin miedo", texto: "Conocemos al niño a su ritmo, le mostramos el sillón y los instrumentos antes de empezar.", icon: "heart" },
    { titulo: "Prevención y sellantes", texto: "Sellamos surcos profundos para evitar caries y enseñamos higiene que de verdad se queda.", icon: "shield-check" },
    { titulo: "Caries y traumatismos", texto: "Tratamos caries con técnicas mínimamente invasivas y cuidamos los dientes de leche.", icon: "tooth" },
    { titulo: "Ortodoncia interceptiva", texto: "Detectamos a tiempo mordidas cruzadas o apiñamientos y actuamos antes de que se compliquen.", icon: "aligners" },
  ],
  pasos: [
    { titulo: "Primera evaluación", texto: "Conocemos al niño, evaluamos boca y mordida, y conversamos con los padres sin apuro." },
    { titulo: "Plan a su medida", texto: "Definimos qué conviene hacer y cuándo, con opciones para cada edad y cada familia." },
    { titulo: "Control y juego", texto: "Volver al dentista se vuelve algo normal: lo que aprende hoy lo protege toda la vida." },
  ],
  especialistas: ["isabel-kurth", "javiera-hosiasson", "angelica-mena"],
  faq: [
    { q: "¿A qué edad debe ser la primera visita al dentista?", a: "Lo ideal es cuando aparece el primer diente de leche, o a más tardar al cumplir el primer año. Así creamos hábitos tempranos y familiarizamos al niño con la clínica." },
    { q: "¿Qué pasa si mi hijo tiene miedo o ansiedad?", a: "Tenemos paciencia y técnicas de adaptación para que se sientan seguros. Además, para niños muy ansiosos, contamos con sedación con óxido nitroso que los relaja sin dormirlos." },
    { q: "¿Qué hacemos en la primera cita?", a: "Nos tomamos el tiempo de conocer al niño, que explore la silla y los instrumentos jugando. Evaluaremos su boquita y te guiaremos en técnicas de cepillado y alimentación." }
  ],
  whatsappMsg: "Hola, me gustaría agendar una hora de odontopediatría para mi hijo/a.",
  imagenes: { hero: "/images/esp/odontopediatria.png" },
};