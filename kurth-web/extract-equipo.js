const fs = require('fs');
const path = require('path');
const d = path.join(__dirname, 'content', 'equipo');
const res = {};
for (const f of fs.readdirSync(d)) {
  if (f === 'index.ts') continue;
  const c = fs.readFileSync(path.join(d, f), 'utf8');
  const nMatch = c.match(/nombre:\s*"([^"]+)"/);
  const eMatch = c.match(/especialidades:\s*\[([^\]]+)\]/);
  const uMatch = c.match(/universidad:\s*"([^"]+)"/);
  const crMatch = c.match(/credenciales:\s*\[([^\]]+)\]/);
  
  res[f] = {
    n: nMatch ? nMatch[1] : null,
    e: eMatch ? eMatch[1].replace(/"/g, '').split(',').map(s => s.trim()).filter(Boolean) : [],
    u: uMatch ? uMatch[1] : null,
    cr: crMatch ? crMatch[1].replace(/"/g, '').split(',').map(s => s.trim()).filter(Boolean) : []
  };
}
console.log(JSON.stringify(res, null, 2));
