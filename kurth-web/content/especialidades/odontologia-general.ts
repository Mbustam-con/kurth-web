import type { Especialidad } from "../types";

export const especialidad: Especialidad = {
  slug: "odontologia-general",
  nombre: "Odontología general",
  plantilla: "estandar",
  seo: {
    title: "Odontología general en Vitacura | Controles y limpieza — Clínica Kurth",
    description:
      "Tu control al día, sin sermones. Controles, higiene y caries con un equipo que ve a toda la familia.",
  },
  hero: {
    eyebrow: "ODONTOLOGÍA GENERAL · VITACURA",
    h1: "Tu control al día, sin sermones.",
    sub: "Controles, higiene y caries resueltos por un equipo que conoce a tu familia por su nombre. La base sana de todo lo demás.",
  },
  tarjetaInicio: { beneficio: "Tu control al día, sin sermones, con un equipo que te ve de verdad.", icon: "shield-check" },
  queTratamos: [
    { titulo: "Controles y limpieza", texto: "Revisión periódica y profilaxis profesional para mantener tu boca sana sin sorpresas.", icon: "smile" },
    { titulo: "Caries", texto: "Detectamos temprano y reparamos con materiales estéticos, mínimo malestar.", icon: "tooth" },
    { titulo: "Sellantes", texto: "En niños y adolescentes: protegemos los dientes nuevos antes de que se llenen.", icon: "shield-check" },
    { titulo: "Diagnóstico y derivación", texto: "Si tu caso necesita especialista, ya está en la misma clínica. No vas y vuelves.", icon: "users" },
  ],
  pasos: [
    { titulo: "Evaluación", texto: "Preguntamos, miramos y escuchamos. Te explicamos lo que ves en tu boca." },
    { titulo: "Plan sencillo", texto: "Definimos qué conviene hacer hoy y qué controlar más adelante." },
    { titulo: "Mantención", texto: "Cada 6 meses. Es la única manera de evitar lo caro: detectando problemas casi antes de aparecer." },
  ],
  especialistas: ["taly-lopez"],
  faq: [
    { q: "¿Cada cuánto debo ir a control?", a: "Recomendamos una visita de revisión y limpieza cada 6 meses. Esto nos permite detectar caries o problemas de encías cuando apenas comienzan y son fáciles de resolver." },
    { q: "¿Sienten dolor los pacientes durante las tapaduras?", a: "Usamos anestesia local de excelente calidad para que no sientas molestias. El objetivo es que estés cómodo de principio a fin." },
    { q: "¿Qué incluye una primera evaluación general?", a: "Revisaremos diente por diente, el estado de tus encías, tomaremos radiografías si hace tiempo no te tomas, y te entregaremos un plan de tratamiento claro si necesitas arreglos." }
  ],
  whatsappMsg: "Hola, vengo del sitio web. Quiero información sobre control general.",
  imagenes: { hero: "/images/esp/odontologia-general.jpg" },
};