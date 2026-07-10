import type { Especialidad } from "../types";

export const especialidad: Especialidad = {
  slug: "implantes-dentales",
  nombre: "Implantología",
  plantilla: "alto-ticket",
  seo: {
    title: "Implantes dentales en Vitacura | Clínica Kurth — 35 años de experiencia",
    description:
      "Recupera tus dientes fijos con implantes dentales en Vitacura. Evaluación con especialistas y planificación digital.",
  },
  hero: {
    eyebrow: "IMPLANTOLOGÍA · VITACURA",
    h1: "Vuelve a comer, hablar y reír sin pensar en tus dientes.",
    sub: "Implantes dentales planificados digitalmente por especialistas, en la clínica que lleva más de 35 años cuidando a las familias de Vitacura.",
  },
  tarjetaInicio: {
    beneficio: "Dientes fijos que se sienten y funcionan como tuyos.",
    icon: "tooth",
  },
  esParaTi: [
    "Perdiste uno o más dientes y evitas sonreír en las fotos.",
    "Tu prótesis removible se mueve al comer o hablar.",
    "Te falta una muela y estás masticando solo por un lado.",
    "Te dijeron que no tenías hueso suficiente y quedaste sin opciones.",
    "Quieres una solución fija, de una vez.",
  ],
  pasos: [
    { titulo: "Evaluación y plan digital", texto: "Estudiamos tu caso con imágenes y planificación digital: sabes qué se hará, cuánto toma y cuánto cuesta antes de empezar." },
    { titulo: "Cirugía e integración", texto: "Colocamos el implante de titanio en una intervención ambulatoria. Durante los meses siguientes se integra a tu hueso." },
    { titulo: "Tu diente definitivo", texto: "Instalamos la corona a medida. Fija, natural y tuya." },
  ],
  porQueKurth: [
    { titulo: "Todo en una clínica", texto: "Cirugía e implantología, rehabilitación y periodoncia en el mismo equipo: el implante no es solo ponerlo, es todo lo que viene después." },
    { titulo: "+35 años de trayectoria", texto: "Casos de alta complejidad resueltos por especialistas que se conocen y trabajan coordinados." },
    { titulo: "Planificación digital", texto: "Ves tu resultado esperado antes de la cirugía. Sin sorpresas." },
    { titulo: "Control a largo plazo", texto: "El implante se cuida. Te acompañamos en la mantención para que te acompañe por décadas." },
  ],
  especialistas: ["juan-jose-palma", "christopher-fleet", "manuel-concha"],
  financiamiento: {
    mensaje: "El valor depende de tu caso; te lo decimos claro en la evaluación, con opciones de pago.",
    chips: ["Evaluación", "Cuotas", "Convenios por validar"],
    microcopy:
      "El precio depende de las imágenes, el número de implantes y si hay injerto. Por eso la evaluación es el primer paso: ahí tienes un valor claro y opciones reales.",
  },
  faq: [
    { q: "¿El procedimiento de instalar un implante es doloroso?", a: "La instalación se hace bajo anestesia local, por lo que no hay dolor durante el proceso. El postoperatorio es usualmente leve y manejable con los analgésicos recetados." },
    { q: "¿Cuánto tarda todo el proceso?", a: "Tras la instalación del implante, necesitamos esperar que el hueso cicatrice alrededor del titanio (oseointegración), lo cual suele tomar de 3 a 6 meses. Luego se coloca la corona definitiva (tiempo referencial)." },
    { q: "¿Qué sucede en la evaluación inicial?", a: "Revisaremos tu escáner 3D para evaluar la cantidad y calidad de tu hueso, lo que nos permite planificar con exactitud el tamaño y la posición del implante." }
  ],
  whatsappMsg: "Hola, me gustaría consultar por una evaluación para implantes dentales.",
  imagenes: { hero: "/images/esp/implantes-dentales.png", galeria: undefined },
};