const fs = require('fs');
const path = require('path');

const equipoDir = path.join(__dirname, 'content/equipo');
const especialidadesDir = path.join(__dirname, 'content/especialidades');

const files = fs.readdirSync(equipoDir).filter(f => f.endsWith('.ts') && f !== 'index.ts');
console.log("=== EQUIPO ===");
for (const file of files) {
  const content = fs.readFileSync(path.join(equipoDir, file), 'utf8');
  console.log(`\n--- ${file} ---`);
  console.log(content);
}

const espFiles = fs.readdirSync(especialidadesDir).filter(f => f.endsWith('.ts') && f !== 'index.ts');
console.log("\n=== ESPECIALIDADES ===");
for (const file of espFiles) {
  const content = fs.readFileSync(path.join(especialidadesDir, file), 'utf8');
  console.log(`\n--- ${file} ---`);
  console.log(content);
}
