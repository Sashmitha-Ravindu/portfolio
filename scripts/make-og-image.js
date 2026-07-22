// Generates public/og-image.png (1200x630) — the social share card.
// Run with: npm run og
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const out = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../public/og-image.png'
);

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#070a13"/>
      <stop offset="100%" stop-color="#12172a"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="0" width="14" height="630" fill="#e11d48"/>
  <text x="90" y="250" font-family="Georgia, serif" font-size="34" fill="#94a3b8">Hi, I'm</text>
  <text x="88" y="330" font-family="Georgia, serif" font-size="86" font-weight="700" fill="#f1f5f9">Sashmitha Ravindu</text>
  <text x="90" y="410" font-family="Georgia, serif" font-size="44" font-weight="700" fill="#4f46e5">Software Engineer</text>
  <text x="90" y="480" font-family="Georgia, serif" font-size="28" fill="#94a3b8">Backend &#183; Cloud &#183; Fintech &#183; DevOps &#183; XR &amp; Robotics</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(out);
console.log('OK og-image.png');
