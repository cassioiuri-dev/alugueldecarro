import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.join(__dirname, "..", "public", "images");

const CAR_PATH =
  "M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11m-14 0h14m-14 0a2 2 0 0 0-2 2v3a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-3a2 2 0 0 0-2-2M7.5 15h.01M16.5 15h.01";

function svgFor(width, height) {
  const cx = width / 2;
  const cy = height / 2;
  const iconSize = Math.min(width, height) * 0.16;
  const scale = iconSize / 24;

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g1" cx="25%" cy="20%" r="60%">
      <stop offset="0%" stop-color="#c9a660" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#c9a660" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="80%" cy="85%" r="55%">
      <stop offset="0%" stop-color="#c9a660" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#c9a660" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="#0d0d0f"/>
  <rect width="${width}" height="${height}" fill="url(#g1)"/>
  <rect width="${width}" height="${height}" fill="url(#g2)"/>
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" fill="none" stroke="#c9a660" stroke-opacity="0.14" stroke-width="2"/>
  <g transform="translate(${cx - iconSize / 2}, ${cy - iconSize / 2}) scale(${scale})" stroke="#c9a660" stroke-opacity="0.4" stroke-width="1.15" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${CAR_PATH}"/>
  </g>
</svg>`;
}

const targets = [
  { file: "hero.webp", width: 1200, height: 1500 },
  { file: "commander.webp", width: 1200, height: 750 },
  { file: "corolla-cross.webp", width: 1200, height: 750 },
  { file: "hrv.webp", width: 1200, height: 750 },
  { file: "virtus.webp", width: 1200, height: 750 },
  { file: "airport-transfer.webp", width: 1200, height: 900 },
  { file: "corporate-events.webp", width: 1200, height: 900 },
  { file: "wedding.webp", width: 1200, height: 900 },
  { file: "executive-travel.webp", width: 1200, height: 900 },
  { file: "chauffeur.webp", width: 1200, height: 900 },
  { file: "hotel-vip.webp", width: 1200, height: 900 },
];

for (const target of targets) {
  const outPath = path.join(imagesDir, target.file);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const svg = svgFor(target.width, target.height);
  await sharp(Buffer.from(svg)).webp({ quality: 85 }).toFile(outPath);
  console.log(`generated ${target.file}`);
}
