/**
 * Build Unichem bag diffuse skins from the GLB kraft UV + product label art.
 * Label is stamped on the front UV island only; back stays plain kraft paper.
 */
import fs from "node:fs";
import path from "node:path";
import { Jimp, intToRGBA, rgbaToInt } from "jimp";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "public", "textures");
fs.mkdirSync(OUT, { recursive: true });

const CLEAN = path.join(OUT, "bag_clean_kraft.jpg");
const LABEL = path.join(OUT, "unichem-bag-front-label.png");

function luma(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

function recolorPaper(clean, accentHex) {
  const out = clean.clone();
  const { width: w, height: h } = clean;
  const accent = hexToRgb(accentHex);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = intToRGBA(clean.getPixelColor(x, y));
      const L = luma(c.r, c.g, c.b) / 255;
      const shade = Math.pow(L, 0.9);
      const nx = x / w;
      const ny = y / h;

      let base = { r: 248, g: 248, b: 245 };
      if (nx > 0.46 && nx < 0.54) base = { r: 40, g: 42, b: 48 };
      if (ny > 0.36 && ny < 0.58) base = { r: accent.r, g: accent.g, b: accent.b };

      out.setPixelColor(
        rgbaToInt(
          Math.round(lerp(base.r * 0.4, base.r, shade)),
          Math.round(lerp(base.g * 0.4, base.g, shade)),
          Math.round(lerp(base.b * 0.4, base.b, shade)),
          255,
        ),
        x,
        y,
      );
    }
  }
  return out;
}

async function stampPanels(base, labelPath) {
  const label = await Jimp.read(labelPath);
  const panelW = Math.round(base.width * 0.42);
  const panelH = Math.round(base.height * 0.72);
  label.resize({ w: panelW, h: panelH });
  // Front UV island only — flip so text reads upright on the model front
  label.flip({ horizontal: true, vertical: true });
  base.composite(label, Math.round(base.width * 0.05), Math.round(base.height * 0.12));
  // Back UV island stays plain kraft (recolorPaper) — no mirrored label clone
  base.flip({ horizontal: true, vertical: false });
}

const PRODUCTS = [
  { id: "terrace-waterproofing", file: "bag-skin-terrace.jpg", accent: "#F1BF0A", name: "Cementitious Terrace Waterproofing", shortName: "Terrace WP" },
  { id: "opc-cement", file: "bag-skin-opc.jpg", accent: "#E8B800", name: "Unichem OPC Cement", shortName: "OPC Cement" },
  { id: "hydroshield", file: "bag-skin-hydro.jpg", accent: "#F5C518", name: "HydroShield Coat", shortName: "HydroShield" },
];

async function main() {
  if (!fs.existsSync(CLEAN)) throw new Error(`Missing ${CLEAN} — run erase pass first`);
  if (!fs.existsSync(LABEL)) throw new Error(`Missing ${LABEL}`);

  const clean = await Jimp.read(CLEAN);
  for (const product of PRODUCTS) {
    console.log("Building", product.id);
    const sheet = recolorPaper(clean, product.accent);
    await stampPanels(sheet, LABEL);
    await sheet.write(path.join(OUT, product.file));
  }
  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
