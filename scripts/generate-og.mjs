// Renders the 1200x630 social share card from public/og.svg.
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const svg = await readFile(new URL("../public/og.svg", import.meta.url));
const output = new URL("../public/og.png", import.meta.url);

const info = await sharp(svg, { density: 144 })
  .resize(1200, 630)
  .png({ compressionLevel: 9 })
  .toFile(output.pathname);

console.log(`Rendered ${output.pathname} (${info.width}x${info.height}, ${info.size} bytes)`);
