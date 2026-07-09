const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function processImages() {
  const logoPath = path.join(__dirname, 'public/imagenes/logo.png');
  const metadata = await sharp(logoPath).metadata();
  console.log(`Logo metadata: width=${metadata.width}, height=${metadata.height}, hasAlpha=${metadata.hasAlpha}, format=${metadata.format}`);

  // Generar icono para app/icon.png
  await sharp(logoPath)
    .resize(512, 512, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .toFile(path.join(__dirname, 'app/icon.png'));
    
  console.log("Generado app/icon.png");

  // Generar apple-touch-icon.png
  await sharp(logoPath)
    .resize(180, 180, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .toFile(path.join(__dirname, 'app/apple-touch-icon.png'));
    
  console.log("Generado app/apple-touch-icon.png");
}

processImages().catch(console.error);
