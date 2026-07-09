const fs = require('fs');
const path = require('path');

const faqs = {
  "cirugia-oral.ts": `[
    { pregunta: "¿Es muy doloroso el postoperatorio?", respuesta: "El procedimiento se realiza con anestesia local para que no sientas dolor. Para los días siguientes, te recetaremos analgésicos y te daremos indicaciones claras para que la recuperación sea rápida y con molestias mínimas." },
    { pregunta: "¿Cuánto dura el procedimiento?", respuesta: "Depende del caso. Una extracción simple puede tomar 20 a 30 minutos, mientras que la extracción de muelas del juicio o cirugías complejas puede requerir entre 45 minutos y una hora (tiempos referenciales)." },
    { pregunta: "¿Qué hacemos en la primera cita?", respuesta: "Revisaremos tu historial, tomaremos o evaluaremos radiografías (y escáner si es necesario) para entender la posición exacta de las piezas. Con eso, planificaremos tu cirugía de forma segura." }
  ]`,
  "endodoncia.ts": `[
    { pregunta: "¿Duele hacerse un tratamiento conducto?", respuesta: "La endodoncia moderna es muy cómoda y se hace bajo anestesia profunda. El objetivo principal del tratamiento es justamente eliminar el dolor que te trajo a la consulta." },
    { pregunta: "¿Cuántas sesiones toma terminarlo?", respuesta: "En muchos casos se puede resolver en una sola sesión de 1 a 2 horas. Si el diente tiene una infección mayor, podríamos requerir una segunda cita (tiempos referenciales)." },
    { pregunta: "¿Qué pasa en la cita de evaluación?", respuesta: "Haremos pruebas térmicas y radiográficas para confirmar si el nervio está comprometido. Si es así, te explicaremos el procedimiento antes de comenzar." }
  ]`,
  "estetica-dental.ts": `[
    { pregunta: "¿Los tratamientos estéticos dañan mis dientes?", respuesta: "Nuestro enfoque es mínimamente invasivo. Usamos materiales y técnicas diseñadas para proteger la estructura natural de tu diente mientras mejoramos su apariencia." },
    { pregunta: "¿Cuánto toma ver los resultados?", respuesta: "Un blanqueamiento puede mostrar resultados en un par de semanas, mientras que un diseño con carillas o resinas puede tomar entre 2 a 4 sesiones dependiendo de la complejidad (tiempos referenciales)." },
    { pregunta: "¿Qué haremos en la primera cita de estética?", respuesta: "Escucharemos lo que buscas, tomaremos fotografías de tu sonrisa y evaluaremos la salud de tus encías y dientes para asegurarnos de construir sobre una base sana." }
  ]`,
  "implantes-dentales.ts": `[
    { pregunta: "¿El procedimiento de instalar un implante es doloroso?", respuesta: "La instalación se hace bajo anestesia local, por lo que no hay dolor durante el proceso. El postoperatorio es usualmente leve y manejable con los analgésicos recetados." },
    { pregunta: "¿Cuánto tarda todo el proceso?", respuesta: "Tras la instalación del implante, necesitamos esperar que el hueso cicatrice alrededor del titanio (oseointegración), lo cual suele tomar de 3 a 6 meses. Luego se coloca la corona definitiva (tiempo referencial)." },
    { pregunta: "¿Qué sucede en la evaluación inicial?", respuesta: "Revisaremos tu escáner 3D para evaluar la cantidad y calidad de tu hueso, lo que nos permite planificar con exactitud el tamaño y la posición del implante." }
  ]`,
  "odontologia-general.ts": `[
    { pregunta: "¿Cada cuánto debo ir a control?", respuesta: "Recomendamos una visita de revisión y limpieza cada 6 meses. Esto nos permite detectar caries o problemas de encías cuando apenas comienzan y son fáciles de resolver." },
    { pregunta: "¿Sienten dolor los pacientes durante las tapaduras?", respuesta: "Usamos anestesia local de excelente calidad para que no sientas molestias. El objetivo es que estés cómodo de principio a fin." },
    { pregunta: "¿Qué incluye una primera evaluación general?", respuesta: "Revisaremos diente por diente, el estado de tus encías, tomaremos radiografías si hace tiempo no te tomas, y te entregaremos un plan de tratamiento claro si necesitas arreglos." }
  ]`,
  "odontopediatria.ts": `[
    { pregunta: "¿A qué edad debe ser la primera visita al dentista?", respuesta: "Lo ideal es cuando aparece el primer diente de leche, o a más tardar al cumplir el primer año. Así creamos hábitos tempranos y familiarizamos al niño con la clínica." },
    { pregunta: "¿Qué pasa si mi hijo tiene miedo o ansiedad?", respuesta: "Tenemos paciencia y técnicas de adaptación para que se sientan seguros. Además, para niños muy ansiosos, contamos con sedación con óxido nitroso que los relaja sin dormirlos." },
    { pregunta: "¿Qué hacemos en la primera cita?", respuesta: "Nos tomamos el tiempo de conocer al niño, que explore la silla y los instrumentos jugando. Evaluaremos su boquita y te guiaremos en técnicas de cepillado y alimentación." }
  ]`,
  "ortodoncia-invisalign.ts": `[
    { pregunta: "¿El tratamiento de ortodoncia duele?", respuesta: "Tanto los frenillos como los alineadores pueden causar una leve presión los primeros días tras un ajuste o cambio de placa, pero es una molestia temporal a la que te adaptas rápidamente." },
    { pregunta: "¿Cuánto tiempo dura el tratamiento?", respuesta: "Los tratamientos con Invisalign suelen ser más rápidos, promediando de 6 a 18 meses según el caso. La ortodoncia tradicional puede extenderse entre 1 y 2 años (tiempos referenciales)." },
    { pregunta: "¿Qué incluye la primera evaluación?", respuesta: "Realizamos un escáner 3D de tu boca sin costo. Verás una simulación de cómo podría quedar tu sonrisa y el especialista te indicará qué tipo de ortodoncia es ideal para ti." }
  ]`,
  "periodoncia.ts": `[
    { pregunta: "¿El sangrado de encías es normal?", respuesta: "El sangrado no es normal e indica inflamación (gingivitis) o infección (periodontitis). Detectarlo a tiempo es clave para evitar la pérdida de hueso y de dientes." },
    { pregunta: "¿Duele el tratamiento de limpieza profunda (raspaje)?", respuesta: "Se realiza con anestesia local para que estés completamente cómodo. Después del procedimiento, es normal sentir un poco de sensibilidad temporal." },
    { pregunta: "¿Qué evaluamos en la primera cita?", respuesta: "Haremos un sondaje periodontal (medimos el espacio entre la encía y el diente) y revisaremos radiografías para determinar el nivel de hueso y diseñar tu plan." }
  ]`,
  "rehabilitacion-oral.ts": `[
    { pregunta: "¿Es doloroso un tratamiento de rehabilitación?", respuesta: "Todos los procedimientos se hacen con anestesia y cuidando tu comodidad. Si hay sensibilidad post-atención, se maneja de forma sencilla con indicaciones claras." },
    { pregunta: "¿Cuánto toma rehabilitar un caso complejo?", respuesta: "Al ser tratamientos integrales, se dividen en fases que pueden ir desde algunas semanas hasta varios meses si incluyen implantes y ortodoncia previa (tiempos referenciales)." },
    { pregunta: "¿En qué consiste la primera evaluación?", respuesta: "Tomaremos fotos, revisaremos tu mordida, el estado de tus dientes actuales y cómo funciona tu articulación para diseñar un plan predecible y completo." }
  ]`,
  "trastornos-temporomandibulares.ts": `[
    { pregunta: "¿Cómo sé si aprieto los dientes (bruxismo)?", respuesta: "Suele manifestarse con dientes desgastados, dolores de cabeza al despertar, o tensión y dolor en los músculos de la cara y el cuello." },
    { pregunta: "¿El uso de plano de relajación elimina el bruxismo?", respuesta: "El plano no cura el hábito, pero es fundamental para proteger tus dientes del desgaste y para relajar la musculatura, disminuyendo los dolores." },
    { pregunta: "¿Qué hacemos en la primera evaluación de TTM?", respuesta: "Evaluaremos tu musculatura facial, cuello, la articulación de la mandíbula y signos de desgaste dental para encontrar la causa del problema y trazar un plan." }
  ]`
};

const d = path.join(__dirname, 'content', 'especialidades');
for (const [file, faqArrayString] of Object.entries(faqs)) {
  const p = path.join(d, file);
  if (fs.existsSync(p)) {
    let c = fs.readFileSync(p, 'utf8');
    c = c.replace(/faq:\s*\[\s*\],?/, `faq: ${faqArrayString},`);
    fs.writeFileSync(p, c);
  }
}
console.log("FAQs actualizadas.");
