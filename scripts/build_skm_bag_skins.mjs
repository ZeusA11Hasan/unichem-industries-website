/**
 * SKM bag skins — layout inspired by professional cement-pack reference:
 * top breathing room → logo → brand line → giant hero band → detail → diagonal base.
 */
import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { Jimp, intToRGBA, rgbaToInt } from "jimp";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "public", "textures");
const LABEL_DIR = path.join(OUT, "_skm_labels");
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(LABEL_DIR, { recursive: true });

const CLEAN = path.join(OUT, "bag_clean_kraft.jpg");

const PRODUCTS = [
  {
    id: "ready-mix-plaster",
    file: "bag-skin-skm-ready-mix.jpg",
    brandA: "SKM",
    brandB: "READY-MIX",
    hero: "READY MIX",
    detail: "PREMIUM ANTI-CRACK READY-TO-USE PLASTER",
    side: "READY MIX",
    weight: "40kg",
    ink: "#0B1B4A",
    brand: "#183FAD",
    band: "#F1BF0A",
    bandInk: "#0B1B4A",
    rail: "#183FAD",
    paper: "#FFFDF5",
    stripe: "#F1BF0A",
  },
  {
    id: "sand-free-plaster",
    file: "bag-skin-skm-sand-free.jpg",
    brandA: "SKM",
    brandB: "SAND-FREE",
    hero: "SAND FREE",
    detail: "INNOVATIVE SANDLESS CEILING & WALL PLASTER",
    side: "SAND FREE",
    weight: "40kg",
    ink: "#04101F",
    brand: "#0A1636",
    band: "#0A1636",
    bandInk: "#F1BF0A",
    rail: "#04101F",
    paper: "#F0F4FA",
    stripe: "#0D9488",
  },
  {
    id: "block-fix-adhesive",
    file: "bag-skin-skm-block-fix.jpg",
    brandA: "SKM",
    brandB: "BLOCK-FIX",
    hero: "ADHESIVE",
    detail: "HIGH PERFORMANCE AAC / ALC BLOCK ADHESIVE",
    side: "ADHESIVE",
    weight: "40kg",
    ink: "#0A1636",
    brand: "#0A1636",
    band: "#183FAD",
    bandInk: "#FFFFFF",
    rail: "#0A1636",
    paper: "#F5F7FC",
    stripe: "#183FAD",
  },
  {
    id: "bond-premium-sb-310",
    file: "bag-skin-skm-bond-premium.jpg",
    brandA: "SKM",
    brandB: "BOND",
    hero: "PREMIUM",
    detail: "SB-310  ·  POLYMER MODIFIED TILE ADHESIVE",
    side: "PREMIUM",
    weight: "20kg",
    ink: "#1A0505",
    brand: "#9B1C1C",
    band: "#C41E3A",
    bandInk: "#FFFFFF",
    rail: "#1A0505",
    paper: "#FFF8F8",
    stripe: "#C41E3A",
  },
  {
    id: "bond-silver-sb-410",
    file: "bag-skin-skm-bond-silver.jpg",
    brandA: "SKM",
    brandB: "BOND",
    hero: "SILVER",
    detail: "SB-410  ·  WALL & FLOOR TILE ADHESIVE",
    side: "SILVER",
    weight: "20kg",
    ink: "#111827",
    brand: "#374151",
    band: "#6B7280",
    bandInk: "#FFFFFF",
    rail: "#111827",
    paper: "#F4F5F7",
    stripe: "#9CA3AF",
  },
  {
    id: "bond-gold-sb-510",
    file: "bag-skin-skm-bond-gold.jpg",
    brandA: "SKM",
    brandB: "BOND",
    hero: "GOLD",
    detail: "SB-510  ·  HIGH POLYMER TYPE-2 ADHESIVE",
    side: "GOLD",
    weight: "20kg",
    ink: "#1C1408",
    brand: "#183FAD",
    band: "#E2B00B",
    bandInk: "#1C1408",
    rail: "#111111",
    paper: "#FFFCF5",
    stripe: "#E2B00B",
  },
];

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Reference-style pack: top gap, logo, brand, giant band, bold detail, full diagonal base */
function buildLabelSvg(p) {
  const W = 1024;
  const H = 1536;
  const heroSize =
    p.hero.length >= 10 ? 78 : p.hero.length >= 8 ? 92 : p.hero.length >= 6 ? 112 : 136;
  const detail = p.detail;
  // Prefer natural line breaks for bigger type
  const detailParts = (() => {
    if (detail.includes("  ·  ")) return detail.split("  ·  ");
    const words = detail.split(" ");
    if (words.length < 4) return [detail];
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
  })();

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${p.paper}"/>
      <stop offset="100%" stop-color="${p.paper}"/>
    </linearGradient>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.1  0 0 0 0 0.1  0 0 0 0.05 0"/>
    </filter>
    <clipPath id="front">
      <rect x="128" y="0" width="896" height="${H}"/>
    </clipPath>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#paper)"/>
  <rect width="${W}" height="${H}" filter="url(#grain)" opacity="0.65"/>

  <!-- ===== SIDE GUSSET ===== -->
  <rect x="0" y="0" width="128" height="${H}" fill="${p.rail}"/>
  <rect x="0" y="0" width="128" height="120" fill="${p.stripe}"/>
  <rect x="0" y="${H - 120}" width="128" height="120" fill="${p.stripe}"/>
  <g transform="translate(40 40)" fill="${p.rail}">
    <rect x="8" y="0" width="32" height="8"/>
    <rect x="8" y="14" width="32" height="8"/>
    <rect x="8" y="28" width="32" height="8"/>
  </g>
  <g transform="translate(40 ${H - 88})" fill="${p.rail}">
    <polygon points="24,0 48,40 0,40"/>
  </g>
  <g transform="translate(64 ${H / 2}) rotate(-90)">
    <text text-anchor="middle" fill="#FFFFFF" font-family="Arial Black, Impact, sans-serif"
          font-size="72" font-weight="900" letter-spacing="16">${esc(p.side)}</text>
  </g>

  <!-- ===== FRONT FACE ===== -->
  <!-- Top breathing room (~180px) then logo -->
  <g transform="translate(448 200)">
    <rect x="0" y="0" width="128" height="128" rx="10" fill="${p.stripe}"/>
    <g transform="translate(24 28)" fill="${p.ink}">
      <polygon points="40,0 80,52 0,52"/>
      <path d="M8 68 Q40 52 72 68" fill="none" stroke="${p.ink}" stroke-width="6" stroke-linecap="round"/>
      <path d="M8 82 Q40 66 72 82" fill="none" stroke="${p.ink}" stroke-width="6" stroke-linecap="round"/>
      <path d="M8 96 Q40 80 72 96" fill="none" stroke="${p.ink}" stroke-width="6" stroke-linecap="round"/>
    </g>
  </g>

  <text x="576" y="410" text-anchor="middle" font-family="Arial Black, Impact, sans-serif"
        font-size="68" font-weight="900" letter-spacing="2">
    <tspan fill="${p.ink}">${esc(p.brandA)}-</tspan><tspan fill="${p.stripe}">${esc(p.brandB)}</tspan>
  </text>

  <!-- Giant hero band -->
  <rect x="128" y="430" width="896" height="190" fill="${p.band}"/>
  <text x="576" y="560" text-anchor="middle" fill="${p.bandInk}"
        font-family="Arial Black, Impact, sans-serif"
        font-size="${heroSize}" font-weight="900" letter-spacing="8">${esc(p.hero)}</text>

  <!-- Clean copy panel — NO overlap with diagonals -->
  <rect x="128" y="620" width="896" height="240" fill="${p.paper}"/>
  <text x="576" y="700" text-anchor="middle" fill="${p.ink}"
        font-family="Arial Black, Impact, sans-serif"
        font-size="${detailParts.length > 1 ? 38 : 42}" font-weight="900" letter-spacing="1">
    ${detailParts.map((line, i) => `<tspan x="576" dy="${i === 0 ? 0 : 52}">${esc(line)}</tspan>`).join("")}
  </text>
  <text x="576" y="${detailParts.length > 1 ? 820 : 770}" text-anchor="middle" fill="${p.ink}"
        font-family="Arial Black, Impact, sans-serif"
        font-size="30" font-weight="900" letter-spacing="2">HEAVY-DUTY MULTI-LAYER PAPER BAG</text>

  <!-- ===== FULL-BLEED DIAGONAL BASE — solid color to bottom edge, no white leftovers ===== -->
  <g clip-path="url(#front)">
    <!-- solid stripe field to absolute bottom -->
    <rect x="128" y="860" width="896" height="676" fill="${p.stripe}"/>

    <!-- dark diagonal cuts only (never white) so bottom stays filled -->
    <polygon points="128,920 620,860 700,960 128,1060" fill="${p.ink}" opacity="0.88"/>
    <polygon points="128,1100 760,960 840,1065 128,1260" fill="${p.ink}" opacity="0.72"/>
    <polygon points="128,1300 900,1080 980,1190 128,1470" fill="${p.ink}" opacity="0.58"/>
    <polygon points="128,1490 1024,1220 1024,1536 128,1536" fill="${p.ink}" opacity="0.92"/>

    <!-- paper accent stripes for the reference look, but stop above bottom edge -->
    <polygon points="200,900 560,860 620,920 260,980" fill="${p.paper}"/>
    <polygon points="280,1060 720,960 780,1035 340,1160" fill="${p.paper}"/>
    <polygon points="360,1220 860,1080 920,1160 420,1340" fill="${p.paper}"/>
  </g>

  <!-- Weight badge — large & bold on the filled base -->
  <g transform="translate(780 1320)">
    <rect x="0" y="0" width="200" height="120" rx="12" fill="${p.paper}" stroke="${p.ink}" stroke-width="8"/>
    <text x="100" y="78" text-anchor="middle" fill="${p.ink}"
          font-family="Arial Black, Impact, sans-serif" font-size="48" font-weight="900">${esc(p.weight)}</text>
  </g>
</svg>`;
}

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

function recolorPaper(clean, accentHex, paperHex) {
  const out = clean.clone();
  const { width: w, height: h } = clean;
  const accent = hexToRgb(accentHex);
  const paper = hexToRgb(paperHex);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = intToRGBA(clean.getPixelColor(x, y));
      const L = luma(c.r, c.g, c.b) / 255;
      const shade = Math.pow(L, 0.92);
      const nx = x / w;
      const ny = y / h;

      let base = { ...paper };
      if (nx > 0.46 && nx < 0.54) base = { r: 17, g: 17, b: 17 };
      if (ny > 0.38 && ny < 0.55) base = { ...accent };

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

async function stampLabel(base, labelPngPath) {
  const label = await Jimp.read(labelPngPath);
  // Stretch to cover full front island height so bottom isn't bare kraft/white
  const panelW = Math.round(base.width * 0.42);
  const panelH = Math.round(base.height * 0.76);
  const ox = Math.round(base.width * 0.05);
  const oy = Math.round(base.height * 0.11);
  label.resize({ w: panelW, h: panelH });
  label.flip({ horizontal: true, vertical: true });
  base.composite(label, ox, oy);
  base.flip({ horizontal: true, vertical: false });
}

async function rasterizeLabel(svg, outPng) {
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1024 },
    font: { loadSystemFonts: true },
  });
  fs.writeFileSync(outPng, resvg.render().asPng());
}

async function main() {
  if (!fs.existsSync(CLEAN)) throw new Error(`Missing ${CLEAN}`);
  const clean = await Jimp.read(CLEAN);

  for (const product of PRODUCTS) {
    console.log("Building", product.id);
    const svg = buildLabelSvg(product);
    const labelPng = path.join(LABEL_DIR, `${product.id}.png`);
    await rasterizeLabel(svg, labelPng);

    const sheet = recolorPaper(clean, product.band, product.paper);
    await stampLabel(sheet, labelPng);
    await sheet.write(path.join(OUT, product.file));
  }

  console.log("Done — wrote", PRODUCTS.length, "reference-style SKM pack skins.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
