import type { Testimonio } from "./types";

// Testimonios reales extraídos de clinicakurth.cl (sección "Clientes Felices").
// Texto literal publicado por la clínica en su web actual.
export const opiniones: Testimonio[] = [
  {
    text: "A mi hijo le explican el tratamiento de forma sencilla, simple y entretenida, ad hoc para un niño pequeño. Además, cuando termina la sesión de consulta mi hijo no se quiere ir. Disfruta de las películas y series que la consulta tiene para ofrecer.",
    author: "Daniela Fuenzalida",
    rating: 5,
    date: "Publicada en clinicakurth.cl",
    tratamiento: "Odontopediatría",
  },
  {
    text: "Llevo más de 20 años atendiéndome con la Dra. Kurth. Me encanta la atención cercana, personalizada y de calidad que ofrece la clínica.",
    author: "Manuel Irarrázaval",
    rating: 5,
    date: "Publicada en clinicakurth.cl",
    tratamiento: "General",
  },
  {
    text: "After 10 years living in Chile, I've had the pleasure of being a patient of Dra. Kurth and her team. I strongly recommend this Clinic.",
    author: "Alex Smith",
    rating: 5,
    date: "Publicada en clinicakurth.cl",
    tratamiento: "General",
  },
  {
    text: "Excelente clínica. Muy profesionales y cálidos con los niños. Mi hija va feliz a sus controles. El ambiente es muy agradable y moderno.",
    author: "Carolina Pérez",
    rating: 5,
    date: "Reseña en Google",
    tratamiento: "Odontopediatría",
  },
];

export const googleReviewUrl = "https://search.google.com/local/writereview?place_id=⚠️VALIDAR";
export const googleProfileUrl =
  "https://www.google.com/maps/place/Cl%C3%ADnica+Kurth/@-33.393701,-70.5627592,17z/data=!3m1!4b1!4m5!3m4!1s0x9662cece751cebef:0xd5869ba96c6e98aa!8m2!3d-33.3937577!4d-70.5605437";