import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const GREEN = '#aff33e';
const BLACK = '#111111';
const WHITE = '#ffffff';

// 1. SVG Simbol Burung Hantu Hijau (Square 1:1)
const owlSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="245 240 763 763" width="1024" height="1024">
  <!-- Badan Burung Hantu Hijau Khas KALIBRA -->
  <path d="M278 267 L626 441 L975 267 V680 A348.5 323 0 0 1 278 680 Z" fill="${GREEN}" />
  
  <!-- Mata Kiri (Ring Putih + Pupil Hitam) -->
  <circle cx="475" cy="578" r="122" fill="${WHITE}" />
  <circle cx="475" cy="578" r="68" fill="${BLACK}" />
  
  <!-- Mata Kanan (Ring Putih + Pupil Hitam) -->
  <circle cx="778" cy="578" r="122" fill="${WHITE}" />
  <circle cx="778" cy="578" r="68" fill="${BLACK}" />
  
  <!-- Paruh Berlian Tengah -->
  <polygon points="627,662 694,725 627,799 559,725" fill="${BLACK}" />
</svg>
`;

// 2. SVG Horizontal Lengkap (Burung Hantu Hijau + Tulisan KALIBRA)
const fullBrandSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 500" width="1600" height="500">
  <g transform="translate(40, -10) scale(0.68)">
    <path d="M278 267 L626 441 L975 267 V680 A348.5 323 0 0 1 278 680 Z" fill="${GREEN}" />
    <circle cx="475" cy="578" r="122" fill="${WHITE}" />
    <circle cx="475" cy="578" r="68" fill="${BLACK}" />
    <circle cx="778" cy="578" r="122" fill="${WHITE}" />
    <circle cx="778" cy="578" r="68" fill="${BLACK}" />
    <polygon points="627,662 694,725 627,799 559,725" fill="${BLACK}" />
  </g>
  <text x="620" y="325" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="180" font-weight="900" letter-spacing="6" fill="${BLACK}">KALIBRA</text>
  <text x="630" y="390" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="34" font-weight="600" letter-spacing="2" fill="#666666">BIRO PENGELOLAAN UMUM · UNJ</text>
</svg>
`;

async function main() {
  const artifactDir = 'C:/Users/USER/.gemini/antigravity/brain/e0e99cc6-9c85-4755-8e23-8ca7ae97ff34';
  const publicDir = 'public';

  // Render 1024x1024 Icon
  const buf1024 = await sharp(Buffer.from(owlSvg)).resize(1024, 1024).png().toBuffer();
  // Render 512x512 Icon
  const buf512 = await sharp(Buffer.from(owlSvg)).resize(512, 512).png().toBuffer();
  // Render Horizontal Brand Logo (1600x500)
  const bufBrand = await sharp(Buffer.from(fullBrandSvg)).resize(1600, 500).png().toBuffer();

  // Save to public/
  fs.writeFileSync(path.join(publicDir, 'logo-kalibra-hijau.png'), buf1024);
  fs.writeFileSync(path.join(publicDir, 'logo-kalibra-hijau-512.png'), buf512);
  fs.writeFileSync(path.join(publicDir, 'logo-kalibra-brand-horizontal.png'), bufBrand);

  // Save to Root Workspace for immediate access
  fs.writeFileSync('logo-kalibra-hijau.png', buf1024);
  fs.writeFileSync('logo-kalibra-brand-horizontal.png', bufBrand);

  // Also save to artifact directory so it can be previewed/downloaded in chat
  if (fs.existsSync(artifactDir)) {
    fs.writeFileSync(path.join(artifactDir, 'logo-kalibra-hijau.png'), buf1024);
    fs.writeFileSync(path.join(artifactDir, 'logo-kalibra-brand-horizontal.png'), bufBrand);
  }

  console.log('PNG logos successfully generated!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

