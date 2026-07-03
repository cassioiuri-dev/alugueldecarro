import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.join(__dirname, "..", "public", "images");

const files = fs.readdirSync(imagesDir).filter((f) => f.endsWith(".webp"));

for (const file of files) {
  const fullPath = path.join(imagesDir, file);
  const buffer = fs.readFileSync(fullPath);
  const isRealWebp = buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP";

  if (isRealWebp) {
    console.log(`OK      ${file}`);
    continue;
  }

  const meta = await sharp(buffer).metadata();
  await sharp(buffer).webp({ quality: 85 }).toFile(fullPath + ".tmp");
  fs.renameSync(fullPath + ".tmp", fullPath);
  console.log(`FIXED   ${file}  (was ${meta.format}, ${meta.width}x${meta.height} -> re-encoded as webp)`);
}
