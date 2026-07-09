const fs = require('fs');
const path = require('path');
const d = path.join(__dirname, 'content', 'especialidades');
for (const f of fs.readdirSync(d)) {
  if (f === 'index.ts' || !f.endsWith('.ts')) continue;
  const p = path.join(d, f);
  let c = fs.readFileSync(p, 'utf8');
  c = c.replace(/pregunta:/g, 'q:').replace(/respuesta:/g, 'a:');
  fs.writeFileSync(p, c);
}
console.log("Tipos de FAQ arreglados.");
