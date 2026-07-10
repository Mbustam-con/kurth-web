import type { Especialidad } from "../types";

export const especialidad: Especialidad = {
  slug: "cirugia-oral",
  nombre: "Cirugía oral",
  plantilla: "estandar",
  seo: {
    title: "Cirugía oral en Vitacura | Muelas del juicio — Clínica Kurth",
    description:
      "Muelas del juicio, extracciones complejas y biopsias. Seguridad, técnica y postoperatorio acompañado.",
  },
  hero: {
    eyebrow: "CIRUGÍA ORAL · VITACURA",
    h1: "Extracciones seguras, con postoperatorio acompañado.",
    sub: "Muelas del juicio incluso impactadas, extracciones difíciles y biopsias. El cirujano tiene la técnica para resolver y el equipo para acompañar lo que viene después.",
  },
  tarjetaInicio: { beneficio: "Extracciones complejas con un cirujano, no con apuro.", icon: "tooth" },
  queTratamos: [
    { titulo: "Muelas del juicio", texto: "Retención ósea, daño al segundo molar, infección: cuando conviene sacarlas, mejor con un cirujano.", icon: "tooth" },
    { titulo: "Extracciones complejas", texto: "Raíces quebradas, posición difícil o cercanía a estructuras delicadas. Aquí no se apura.", icon: "shield-check" },
    { titulo: "Biopsias de encía y mucosa", texto: "Lesiones en la boca que merecen estudio: protocolo claro, paciente informado.", icon: "info" },
    { titulo: "Cirugía preprotésica", texto: "Preparar para implante o prótesis cuando falta encía o hueso.", icon: "aligners" },
  ],
  pasos: [
    { titulo: "Evaluación y radiografía", texto: "Vemos las imágenes, evaluamos dificultad y riesgos. Te explicamos todo lo que te espera." },
    { titulo: "Cirugía", texto: "Con anestesia local (sedación cuando amerita). Nos tomamos el tiempo necesario: seguro antes que rápido." },
    { titulo: "Postoperatorio", texto: "Te damos instrucciones claras y una línea de contacto. Controlamos al día siguiente." },
  ],
  especialistas: ["alfredo-noguera", "juan-jose-palma"],
  faq: [
    { q: "¿Es muy doloroso el postoperatorio?", a: "El procedimiento se realiza con anestesia local para que no sientas dolor. Para los días siguientes, te recetaremos analgésicos y te daremos indicaciones claras para que la recuperación sea rápida y con molestias mínimas." },
    { q: "¿Cuánto dura el procedimiento?", a: "Depende del caso. Una extracción simple puede tomar 20 a 30 minutos, mientras que la extracción de muelas del juicio o cirugías complejas puede requerir entre 45 minutos y una hora (tiempos referenciales)." },
    { q: "¿Qué hacemos en la primera cita?", a: "Revisaremos tu historial, tomaremos o evaluaremos radiografías (y escáner si es necesario) para entender la posición exacta de las piezas. Con eso, planificaremos tu cirugía de forma segura." }
  ],
  whatsappMsg: "Hola, me gustaría consultar por una evaluación para cirugía oral / extracción.",
  imagenes: { hero: "/images/esp/cirugia-oral.png" },
};