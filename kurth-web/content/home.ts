// Página de inicio — copy literal del DEV-SPEC §7, en piezas para que los componentes lo consuman.

export const home = {
  hero: {
    eyebrow: "CLÍNICA ODONTOLÓGICA · VITACURA",
    h1: "Más de 35 años cuidando las sonrisas de Vitacura.",
    h1Highlight: "sonrisas",
    sub: "Todas las especialidades en un solo lugar, con un equipo de 13 especialistas que conoce a tu familia por su nombre. De los primeros dientes de tus hijos a tu nueva sonrisa.",
    whatsappMsg: "Hola, me gustaría información para agendar una hora de evaluación.",
    // Tag pills sobre el hero (nombres de especialidades). El componente itera este array.
    tagPills: [
      "Ortodoncia e Invisalign",
      "Implantes",
      "Estética dental",
      "Odontopediatría",
      "Endodoncia",
      "Periodoncia",
    ],
  },
  // Stats row DENTORA-style: solo datos VERIFICADOS de content/site.ts (35 / 3.000 / 5,0 / 243).
  stats: {
    eyebrow: "EN CIFRAS",
    introLabel: "Tres generaciones de familias confían en Clínica Kurth.",
    items: [
      { value: "+35", label: "Años de trayectoria" },
      { value: "+3.000", label: "Pacientes atendidos" },
      { value: "5,0", label: "Calificación Google", suffix: "★" },
      { value: "243", label: "Reseñas verificadas" },
    ],
  },
  trustBadges: [
    { icon: "clock", title: "+35 años de trayectoria", desc: "Tres generaciones de pacientes nos han confiado su sonrisa." },
    { icon: "users", title: "13 especialistas · 10 especialidades", desc: "Una sola clínica para todo lo que tu boca necesita." },
    { icon: "star", title: "5,0 ★ · 243 reseñas en Google", desc: "La confianza que solo se gana con décadas." },
    { icon: "shield-check", title: "+3.000 pacientes y sus familias", desc: "Pacientes que vuelven, y nos traen a los suyos." },
  ],
  porQueKurth: {
    eyebrow: "POR QUÉ KURTH",
    h2: "La clínica en la que Vitacura confía hace 35 años.",
    items: [
      { titulo: "Trayectoria familiar", texto: "Tres generaciones de pacientes nos han confiado su sonrisa." },
      { titulo: "Equipo completo", texto: "13 especialistas trabajando coordinados: no te derivamos afuera, te resolvemos aquí." },
      { titulo: "Tecnología y planificación", texto: "Diagnóstico y planificación digital para que sepas qué esperar antes de empezar." },
      { titulo: "Trato cercano", texto: "Nos conocen por la paciencia con los niños. Esa misma calma la recibes tú." },
    ],
  },
  equipo: {
    eyebrow: "EL EQUIPO",
    h2: "Conoce a quienes van a cuidar tu sonrisa.",
    sub: "13 especialistas certificados. Que sepan tu nombre no es decoración: es nuestra identidad.",
    ctaLabel: "Ver todo el equipo",
  },
  opiniones: {
    eyebrow: "OPINIONES",
    h2: "5,0 estrellas no se consiguen solas.",
    sub: "La confianza de cientos de pacientes hoy está en Google.",
  },
  comoAgendar: {
    eyebrow: "CÓMO AGENDAR",
    h2: "Un camino simple, sin vueltas ni esperas eternas.",
    steps: [
      { titulo: "Escríbenos o déjanos tus datos", texto: "WhatsApp directo o el formulario de abajo. Tú eliges cuándo." },
      { titulo: "Te contactamos y coordinamos tu hora", texto: "Dentro del horario de atención coordinamos una hora que te acomode." },
      { titulo: "Llegas, te evaluamos y te explicamos todo con calma", texto: "Te evaluamos con calma y te explicamos solo lo que necesitas — la decisión es tuya." },
    ],
  },
  conversion: {
    eyebrow: "AGENDA TU HORA",
    h2: "Agenda tu hora.",
    sub: "Déjanos tus datos y te contactamos dentro del horario de atención para coordinar tu hora.",
    whatsappMsg: "Hola, me gustaría información para agendar una hora de evaluación.",
  },
  // Photo CTA banner DENTORA-style — entre el bloque de conversión y la ubicación.
  photoCta: {
    alt: "Paciente en tratamiento de ortodoncia en la Clínica Kurth",
    h2: "Tu mejor sonrisa te está esperando.",
    sub: "Coordinamos tu hora dentro del horario de atención y te explicamos todo con calma.",
  },
  // Final CTA — section teal sólido. Trust line SOLO con claims reales (sin inventar).
  finalCta: {
    eyebrow: "EMPIEZA HOY",
    h2: "Tu sonrisa más sana empieza hoy.",
    sub: "Pide tu primera consulta en menos de 2 minutos. Te contactamos dentro del horario de atención.",
    trustLine: ["5,0★ en Google", "+35 años en Vitacura", "Todas las edades"],
    whatsappMsg: "Hola, me gustaría información para agendar una hora de evaluación.",
  },
};