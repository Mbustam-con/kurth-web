import type { Especialidad } from "../types";

export const especialidad: Especialidad = {
  slug: "endodoncia",
  nombre: "Endodoncia",
  plantilla: "estandar",
  seo: {
    title: "Endodoncia en Vitacura | Salvar tu diente — Clínica Kurth",
    description:
      "Salvamos tu diente con tratamiento de conducto. Mito del dolor desmontado: duele mucho menos de lo que crees.",
  },
  hero: {
    eyebrow: "ENDODONCIA · VITACURA",
    h1: "Salvar tu diente en vez de sacarlo.",
    sub: "El mito del dolor de conducto es del siglo pasado. La endodoncia hoy es un procedimiento ordenado, con anestesia y mucho menos malestar del que piensas.",
  },
  tarjetaInicio: { beneficio: "Salvar tu diente natural. Es lo mejor que puedes conservar.", icon: "tooth" },
  queTratamos: [
    { titulo: "Diente con caries profunda", texto: "Cuando la caries llegó al nervio, la endodoncia es la alternativa a la extracción.", icon: "tooth" },
    { titulo: "Dolor espontáneo", texto: "Dolor que aparece solo o empeora de noche: señal de nervio comprometido.", icon: "bolt" },
    { titulo: "Trauma y fractura", texto: "Diente golpeado o fracturado: muchas veces es recuperable con tratamiento y corona.", icon: "shield-check" },
    { titulo: "Retratamiento", texto: "Si una endodoncia anterior pasó algo, evaluamos cuándo rehacer y cuándo otra vía.", icon: "check" },
  ],
  pasos: [
    { titulo: "Diagnóstico", texto: "Radiografía y pruebas con frío/calor para confirmar si la endodoncia es necesaria o si hay otra vía." },
    { titulo: "Tratamiento", texto: "En una o dos sesiones, con anestesia. La gran mayoría es perfectamente tolerable." },
    { titulo: "Restauración", texto: "Tras la endodoncia el diente se refuerza, normalmente con corona, para que dure décadas." },
  ],
  especialistas: [],
  faq: [
    { q: "¿Duele hacerse un tratamiento conducto?", a: "La endodoncia moderna es muy cómoda y se hace bajo anestesia profunda. El objetivo principal del tratamiento es justamente eliminar el dolor que te trajo a la consulta." },
    { q: "¿Cuántas sesiones toma terminarlo?", a: "En muchos casos se puede resolver en una sola sesión de 1 a 2 horas. Si el diente tiene una infección mayor, podríamos requerir una segunda cita (tiempos referenciales)." },
    { q: "¿Qué pasa en la cita de evaluación?", a: "Haremos pruebas térmicas y radiográficas para confirmar si el nervio está comprometido. Si es así, te explicaremos el procedimiento antes de comenzar." }
  ],
  whatsappMsg: "Hola, vengo del sitio web. Quiero información sobre endodoncia.",
  imagenes: { hero: "/images/esp/endodoncia.jpg" },
};