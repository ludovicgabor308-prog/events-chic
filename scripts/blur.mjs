/**
 * Builds lib/blur.json: a tiny (16 px) blurred WebP of every photo, as a
 * data URL. next/image shows it instantly while the real photo streams in,
 * so slow connections see colour and shape instead of empty boxes.
 * Run after adding photos: npm run blur
 */
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public/images");
const out = {};

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) {
      const buf = await sharp(full).resize(16, 16, { fit: "inside" }).modulate({ saturation: 1.2 }).webp({ quality: 40 }).toBuffer();
      const key = "/images/" + path.relative(root, full).split(path.sep).join("/");
      out[key] = `data:image/webp;base64,${buf.toString("base64")}`;
    }
  }
}

await walk(root);
await writeFile("lib/blur.json", JSON.stringify(out, null, 0) + "\n");
console.log(`blur: ${Object.keys(out).length} placeholders written to lib/blur.json`);
