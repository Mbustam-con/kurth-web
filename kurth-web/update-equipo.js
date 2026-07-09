const fs = require('fs');
const path = require('path');

const bios = {
  "alfredo-noguera.ts": "Soy el Dr. Alfredo Noguera, Cirujano Dentista de la Universidad de los Andes con especialización en Cirugía y Traumatología Maxilofacial. Además, soy docente de postgrado en la Pontificia Universidad Católica de Chile, lo que me permite brindarte atención basada en el conocimiento más actualizado.",
  "angelica-mena.ts": "Soy la Dra. Angélica Mena, Cirujano Dentista de la Universidad de Chile con especialidad en Odontopediatría y Armonización Orofacial. Me dedico a cuidar la sonrisa de los más pequeños y a realzar la estética de mis pacientes con dedicación y calidez.",
  "catalina-vial.ts": "Soy la Dra. Catalina Vial, Cirujano Dentista de la Universidad de los Andes con especialidad en Trastornos Temporomandibulares y Disfunción Orofacial. Mi objetivo es entregarte un diagnóstico preciso y alivio concreto a esos dolores que afectan tu calidad de vida.",
  "christopher-fleet.ts": "Soy el Dr. Christopher Fleet, Cirujano Dentista de la Universidad de Chile y especialista en Periodoncia e Implantología Oral por la Universidad Andrés Bello. Como miembro de la Sociedad de Periodoncia de Chile, estoy comprometido con recuperar y proteger la salud estructural de tu sonrisa.",
  "isabel-kurth.ts": "Soy la Dra. Isabel Kurth, Cirujano Dentista de la Universidad de Chile especializada en Odontopediatría. Mi prioridad es que cada visita sea una experiencia tranquila y positiva para los niños, cuidando su salud dental desde los primeros años.",
  "javiera-hosiasson.ts": "Soy la Dra. Javiera Hosiasson, especialista en Odontopediatría de la Universidad Nacional Andrés Bello. Cuento con certificación en sedoanalgesia con óxido nitroso para brindar tratamientos sin temor, y atiendo a mis pacientes tanto en español como en inglés fluido.",
  "jose-castro.ts": "Soy la Dra. Josefina Castro, Cirujano Dentista de la Universidad de los Andes y especialista en Periodoncia por la Universidad Finis Terrae. Me dedico a devolverle la salud a tus encías con un enfoque preventivo y tratamientos que protegen tu sonrisa a largo plazo.",
  "jose-eugenio-figueroa.ts": "Soy el Dr. Jose Eugenio Figueroa, Cirujano Dentista y especialista en Rehabilitación Oral de la Universidad de los Andes. A través de la estética y la rehabilitación, te ayudo a recuperar la función y confianza en tu sonrisa, abordando desde el diagnóstico hasta el resultado final.",
  "juan-jose-palma.ts": "Soy el Dr. Juan José Palma, especialista en Implantología Bucomaxilofacial de la Universidad del Desarrollo. Mi misión es devolverte la seguridad al masticar y sonreír, utilizando técnicas avanzadas para reponer los dientes que has perdido.",
  "manuel-concha.ts": "Soy el Dr. Manuel Concha, Cirujano Dentista de la Universidad de Concepción y especialista en Periodoncia de la Universidad de Chile. Como miembro activo de la Sociedad Chilena de Periodoncia y del International Team for Implantology, ofrezco soluciones integrales para tus encías e implantes.",
  "paula-duena.ts": "Soy la Dra. Paula Dueña, especialista en Rehabilitación Oral y Odontología Estética de la Universidad Finis Terrae. Trabajo con dedicación para recuperar casos complejos, devolviendo la estética y la correcta función a cada uno de mis pacientes.",
  "ricardo-munoz.ts": "Soy el Dr. Ricardo Muñoz, especialista en Ortodoncia y Trastornos Témporomandibulares por la Universidad de Chile. Con certificación en Invisalign y como Director del Programa de Ortodoncia de la Universidad Mayor, diseño tratamientos personalizados para alinear tu sonrisa con la máxima precisión.",
  "taly-lopez.ts": "Soy la Dra. Taly López, Cirujano Dentista de la Pontificia Universidad Católica de Chile, con experiencia internacional en la Universidad Hebrea de Jerusalén. Actualmente me especializo en Ortodoncia en la Universidad de los Andes para brindarte siempre el mejor cuidado general y ortodóncico."
};

const d = path.join(__dirname, 'content', 'equipo');
for (const [file, bio] of Object.entries(bios)) {
  const p = path.join(d, file);
  if (fs.existsSync(p)) {
    let c = fs.readFileSync(p, 'utf8');
    const escapedBio = bio.replace(/"/g, '\\"');
    const comment = "// TODO(cliente): validar bio\\n  ";
    c = c.replace(/bio:\s*undefined,?/, `${comment}bio: "${escapedBio}",`);
    fs.writeFileSync(p, c);
  }
}
console.log("Bios actualizadas.");
