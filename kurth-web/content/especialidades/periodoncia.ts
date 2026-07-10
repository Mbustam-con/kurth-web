import type { Especialidad } from "../types";

export const especialidad: Especialidad = {
  slug: "periodoncia",
  nombre: "Periodoncia",
  plantilla: "estandar",
  seo: {
    title: "Periodoncia en Vitacura | Encías que sangran — Clínica Kurth",
    description:
      "Encías que sangran, mal aliento o movilidad son señales que detectadas a tiempo salvan tus dientes. Especialista en Vitacura.",
  },
  hero: {
    eyebrow: "PERIODONCIA · VITACURA",
    h1: "Detectar las encías a tiempo salva tus dientes.",
    sub: "Sangrado al cepillar, mal aliento o movilidad no son normales y no se arreglan solos. La buena noticia: si actuamos temprano, conservas tus dientes.",
  },
  tarjetaInicio: { beneficio: "Encías sanas hoy evitan perder dientes mañana.", icon: "shield-check" },
  queTratamos: [
    { titulo: "Gingivitis", texto: "Sangrado y enrojecimiento. La fase reversible: aquí estamos a tiempo.", icon: "smile" },
    { titulo: "Periodontitis", texto: "Infección que ya alcanza el hueso. Detenerla a tiempo es la diferencia entre conservar o perder tus dientes.", icon: "tooth" },
    { titulo: "Movilidad y sangrado", texto: "Dientes que se mueven y sangrado al comer: señales que conviene tratar antes de que se compliquen.", icon: "shield-check" },
    { titulo: "Raspaje y mantención", texto: "Limpieza más profunda para estabilizar y un plan de control sencillo.", icon: "check" },
  ],
  pasos: [
    { titulo: "Diagnóstico periodontal", texto: "Medimos surcos, evaluamos radiografía y definimos la fase en la que estás." },
    { titulo: "Tratamiento", texto: "Raspaje y alisado en sesiones cortas. A veces se completa con cirugía mínimamente invasiva." },
    { titulo: "Mantención", texto: "Cada 3–4 meses al inicio, espaciando según evolución. La clave está en sostener el resultado." },
  ],
  especialistas: ["jose-castro", "christopher-fleet", "manuel-concha"],
  faq: [
    { q: "¿El sangrado de encías es normal?", a: "El sangrado no es normal e indica inflamación (gingivitis) o infección (periodontitis). Detectarlo a tiempo es clave para evitar la pérdida de hueso y de dientes." },
    { q: "¿Duele el tratamiento de limpieza profunda (raspaje)?", a: "Se realiza con anestesia local para que estés completamente cómodo. Después del procedimiento, es normal sentir un poco de sensibilidad temporal." },
    { q: "¿Qué evaluamos en la primera cita?", a: "Haremos un sondaje periodontal (medimos el espacio entre la encía y el diente) y revisaremos radiografías para determinar el nivel de hueso y diseñar tu plan." }
  ],
  whatsappMsg: "Hola, me gustaría agendar una evaluación de periodoncia.",
  imagenes: { hero: "/images/esp/periodoncia.png" },
};