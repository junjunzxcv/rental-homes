#!/usr/bin/env node
/**
 * Generates stylized flat-illustration PLACEHOLDER photos for every demo home.
 * Output: public/placeholders/<slug>/1.svg … 6.svg
 *   1 Exterior · 2 Living room · 3 Bedroom · 4 Kitchen · 5 Bathroom · 6 View
 *
 * Run: node scripts/generate-placeholders.mjs
 * Replace these with real photos (public/properties/<slug>/) — see README "Editing homes".
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const W = 1200;
const H = 900;
const FONT = "Inter, system-ui, sans-serif";

/**
 * Per-property palette and scene options.
 * sky1/sky2: sky gradient · wall: interior wall · floor · wood · fabric: sofa/bed
 * accent: pillows/decor · plant · dark: outlines/silhouettes · sea / land: view colors
 */
const homes = [
  {
    slug: "casa-alon-siargao",
    trees: "palm", house: "villa", view: "beach",
    c: { sky1: "#9fd3cf", sky2: "#f6e7c8", wall: "#f3e6d3", floor: "#d9b98f", wood: "#a9744a", fabric: "#2f7d74", accent: "#e08a5b", plant: "#3f8a5f", dark: "#1d3b38", sea: "#2f9a95", land: "#f0d9ae", roof: "#c8623d" },
  },
  {
    slug: "pine-ridge-cabin-baguio",
    trees: "pine", house: "cabin", view: "mountains",
    c: { sky1: "#c9d6d0", sky2: "#eef0e6", wall: "#e9dfcf", floor: "#8a5f3f", wood: "#7a4e30", fabric: "#6f7f5a", accent: "#b5523a", plant: "#4d6b4a", dark: "#2a3328", sea: "#7d9a8a", land: "#5c7a55", roof: "#5a3b26" },
  },
  {
    slug: "the-loft-bgc",
    trees: "none", house: "tower", view: "city",
    c: { sky1: "#b8c4d6", sky2: "#f2d9c4", wall: "#ece8e2", floor: "#b9a58c", wood: "#6d5847", fabric: "#3b4a5c", accent: "#d39a4a", plant: "#4f7a5a", dark: "#232a35", sea: "#55647a", land: "#8e98a8", roof: "#3b4a5c" },
  },
  {
    slug: "bahay-kubo-retreat-batangas",
    trees: "palm", house: "kubo", view: "beach",
    c: { sky1: "#f7c9a0", sky2: "#fbeedc", wall: "#f1dfc4", floor: "#c9a06b", wood: "#9a6a3c", fabric: "#c8623d", accent: "#2f7d74", plant: "#5a8a3f", dark: "#3a2a1c", sea: "#3a8fa0", land: "#efd2a2", roof: "#b88a4a" },
  },
  {
    slug: "lakeview-house-tagaytay",
    trees: "mixed", house: "house", view: "lake",
    c: { sky1: "#cfe0dc", sky2: "#f4ecdf", wall: "#eae4d6", floor: "#b59a78", wood: "#86664a", fabric: "#8a9a6e", accent: "#c97b56", plant: "#557a4a", dark: "#2b3a33", sea: "#6fa3a8", land: "#7f9c6a", roof: "#5e6e5a" },
  },
  {
    slug: "coral-townhouse-cebu",
    trees: "palm", house: "townhouse", view: "beach",
    c: { sky1: "#a8dcd9", sky2: "#fde3d3", wall: "#f8e8dd", floor: "#dcbfa0", wood: "#b07a55", fabric: "#e07a68", accent: "#2a8f8a", plant: "#4a9a6a", dark: "#2c3a40", sea: "#24a3a8", land: "#f5dcc0", roof: "#e07a68" },
  },
];

const rooms = ["Exterior", "Living room", "Bedroom", "Kitchen", "Bathroom", "View"];

// ---------- helpers ----------
const rect = (x, y, w, h, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const circle = (cx, cy, r, fill, extra = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;

function label(room) {
  const text = `PLACEHOLDER PHOTO · ${room.toUpperCase()}`;
  const w = Math.round(text.length * 12.4 + 44);
  return `<g><rect x="28" y="${H - 72}" width="${w}" height="44" rx="22" fill="#1d2b2a" fill-opacity="0.72"/>` +
    `<text x="${28 + w / 2}" y="${H - 44}" text-anchor="middle" font-family="${FONT}" font-size="17" font-weight="600" letter-spacing="1.5" fill="#fffdf9">${text}</text></g>`;
}

function palm(x, base, s, c) {
  const top = base - 260 * s;
  const leaves = [-70, -35, 0, 35, 70, 110, -110]
    .map((a) => `<path d="M0 0 q ${60 * s} ${-30 * s} ${130 * s} ${10 * s} q ${-70 * s} ${-5 * s} ${-130 * s} ${-10 * s}z" fill="${c.plant}" transform="rotate(${a})"/>`)
    .join("");
  return `<path d="M${x} ${base} q ${20 * s} ${-130 * s} ${-10 * s} ${-260 * s}" stroke="${c.wood}" stroke-width="${14 * s}" fill="none" stroke-linecap="round"/>` +
    `<g transform="translate(${x - 10 * s} ${top})">${leaves}<g transform="scale(-1 1)">${leaves}</g></g>`;
}

function pine(x, base, s, fill, trunk) {
  return rect(x - 6 * s, base - 30 * s, 12 * s, 30 * s, trunk) +
    path(`M${x} ${base - 230 * s} L${x + 60 * s} ${base - 120 * s} L${x + 35 * s} ${base - 120 * s} L${x + 80 * s} ${base - 30 * s} L${x - 80 * s} ${base - 30 * s} L${x - 35 * s} ${base - 120 * s} L${x - 60 * s} ${base - 120 * s}Z`, fill);
}

function trees(kind, c, positions) {
  return positions.map(([x, base, s]) => {
    if (kind === "palm") return palm(x, base, s, c);
    if (kind === "pine") return pine(x, base, s, c.plant, c.wood);
    if (kind === "mixed") return x % 2 ? pine(x, base, s, c.plant, c.wood) : circle(x, base - 120 * s, 90 * s, c.plant) + rect(x - 8 * s, base - 60 * s, 16 * s, 60 * s, c.wood);
    return "";
  }).join("");
}

const skyDefs = (c) => `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky1}"/><stop offset="1" stop-color="${c.sky2}"/></linearGradient></defs>`;

// Window with outside scenery (sky + horizon)
function windowView(x, y, w, h, c, home) {
  const hz = y + h * 0.62;
  let outside = rect(x, y, w, h, "url(#sky)");
  if (home.view === "beach") outside += rect(x, hz, w, h * 0.38, c.sea) + rect(x, y + h * 0.85, w, h * 0.15, c.land);
  else if (home.view === "mountains") outside += path(`M${x} ${hz} L${x + w * 0.3} ${y + h * 0.35} L${x + w * 0.6} ${hz - 20} L${x + w * 0.85} ${y + h * 0.4} L${x + w} ${hz} V${y + h} H${x}Z`, c.land);
  else if (home.view === "lake") outside += path(`M${x} ${hz} L${x + w * 0.5} ${y + h * 0.38} L${x + w} ${hz}Z`, c.land) + rect(x, hz, w, h * 0.38, c.sea);
  else outside += [0.05, 0.22, 0.4, 0.58, 0.75].map((f, i) => rect(x + w * f, y + h * (0.35 + (i % 3) * 0.1), w * 0.14, h, c.sea)).join("");
  return `<clipPath id="win"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#win)">${outside}</g><g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c.dark}" stroke-width="10"/>` +
    `<line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="${c.dark}" stroke-width="6"/></g>`;
}

function plantPot(x, base, c, s = 1) {
  return path(`M${x - 30 * s} ${base - 70 * s} h${60 * s} l${-8 * s} ${70 * s} h${-44 * s}z`, c.accent) +
    `<g fill="${c.plant}">` +
    [-40, -15, 15, 40].map((a) => `<ellipse cx="${x}" cy="${base - 120 * s}" rx="${16 * s}" ry="${55 * s}" transform="rotate(${a} ${x} ${base - 70 * s})"/>`).join("") + `</g>`;
}

// ---------- scenes ----------
function exterior(home) {
  const { c } = home;
  let s = skyDefs(c) + rect(0, 0, W, H, "url(#sky)") + circle(930, 190, 70, "#fff6e0", 'fill-opacity="0.9"');
  if (home.view === "mountains") s += path("M0 560 L220 360 L420 520 L640 330 L900 540 L1200 380 V900 H0Z", c.sea, 'fill-opacity="0.5"');
  s += rect(0, 640, W, 260, home.house === "tower" ? "#b9b2a6" : c.land);
  if (home.trees === "palm") s += rect(0, 640, W, 30, c.sea, 'fill-opacity="0.35"');
  const d = c.dark;
  switch (home.house) {
    case "villa":
      s += rect(330, 420, 540, 230, c.wall) + rect(300, 395, 600, 32, c.roof) + rect(380, 480, 140, 120, d, 'fill-opacity="0.8"') +
        rect(560, 470, 90, 180, c.wood) + rect(690, 480, 130, 120, d, 'fill-opacity="0.8"') + rect(300, 650, 600, 14, c.sea);
      break;
    case "cabin":
      s += path("M330 650 V470 L600 290 L870 470 V650Z", c.wood) + path("M300 480 L600 270 L900 480 L870 500 L600 315 L330 500Z", c.roof) +
        rect(540, 520, 120, 130, d, 'fill-opacity="0.8"') + path("M560 420 h80 v70 h-80z", "#f6d98a") + rect(330, 640, 540, 14, d);
      break;
    case "tower":
      s += rect(260, 300, 160, 340, c.sea) + rect(780, 260, 170, 380, c.land) + rect(470, 140, 260, 500, c.fabric);
      for (let y = 170; y < 620; y += 40) for (let x = 490; x < 710; x += 44) s += rect(x, y, 30, 22, (x + y) % 3 ? "#f2d9c4" : "#fffdf9", 'fill-opacity="0.75"');
      break;
    case "kubo":
      s += [380, 500, 700, 820].map((x) => rect(x, 560, 16, 90, c.wood)).join("") + rect(360, 430, 480, 140, c.wall) +
        path("M300 450 L600 250 L900 450Z", c.roof) + rect(560, 470, 80, 100, c.wood) + rect(400, 470, 110, 60, d, 'fill-opacity="0.75"') +
        rect(690, 470, 110, 60, d, 'fill-opacity="0.75"') + rect(540, 570, 120, 16, c.wood);
      break;
    case "house":
      s += rect(320, 430, 560, 220, c.wall) + path("M290 440 L600 290 L910 440Z", c.roof) + rect(370, 480, 170, 110, d, 'fill-opacity="0.8"') +
        rect(580, 490, 90, 160, c.wood) + rect(710, 480, 120, 110, d, 'fill-opacity="0.8"');
      break;
    default: // townhouse
      [[300, c.wall], [500, c.accent], [700, c.wall]].forEach(([x, f]) => {
        s += rect(x, 340, 200, 310, f) + rect(x - 8, 320, 216, 26, c.roof) + rect(x + 30, 380, 140, 90, d, 'fill-opacity="0.75"') +
          rect(x + 70, 530, 60, 120, c.wood) + rect(x + 22, 470, 156, 10, d);
      });
  }
  s += trees(home.trees, c, [[200, 680, 1], [1010, 690, 1.1], [120, 720, 0.7], [1101, 730, 0.75]]);
  return s;
}

function living(home) {
  const { c } = home;
  return skyDefs(c) + rect(0, 0, W, H, c.wall) + rect(0, 680, W, 220, c.floor) +
    windowView(380, 140, 440, 330, c, home) +
    rect(250, 470, 700, 30, c.wall, 'stroke="' + c.dark + '" stroke-opacity="0.08"') +
    // sofa
    rect(300, 520, 600, 130, c.fabric, 'rx="26"') + rect(270, 560, 80, 140, c.fabric, 'rx="22"') + rect(850, 560, 80, 140, c.fabric, 'rx="22"') +
    rect(340, 600, 520, 80, c.fabric, 'rx="18" fill-opacity="0.85"') + rect(380, 540, 110, 80, c.accent, 'rx="18"') + rect(720, 540, 110, 80, c.sky2, 'rx="18"') +
    rect(320, 700, 14, 20, c.dark) + rect(866, 700, 14, 20, c.dark) +
    // rug + coffee table
    `<ellipse cx="600" cy="800" rx="380" ry="55" fill="${c.accent}" fill-opacity="0.35"/>` + rect(470, 740, 260, 22, c.wood, 'rx="8"') +
    rect(490, 762, 12, 50, c.wood) + rect(698, 762, 12, 50, c.wood) + circle(560, 728, 14, c.sky1) +
    plantPot(1060, 700, c) + rect(110, 280, 120, 150, c.accent, 'rx="8" fill-opacity="0.8"') + rect(126, 296, 88, 118, c.sky2, 'rx="4"');
}

function bedroom(home) {
  const { c } = home;
  return skyDefs(c) + rect(0, 0, W, H, c.wall) + rect(0, 700, W, 200, c.floor) +
    windowView(860, 150, 240, 300, c, home) +
    // headboard + bed
    rect(300, 360, 480, 220, c.wood, 'rx="20"') + rect(260, 540, 560, 150, "#fffdf9", 'rx="20"') +
    rect(260, 600, 560, 110, c.fabric, 'rx="18"') +
    rect(330, 490, 170, 80, "#fbf6ee", 'rx="22"') + rect(580, 490, 170, 80, "#fbf6ee", 'rx="22"') + rect(260, 640, 560, 16, c.accent) +
    rect(280, 710, 16, 30, c.dark) + rect(784, 710, 16, 30, c.dark) +
    // nightstand + lamp
    rect(110, 560, 130, 150, c.wood, 'rx="10"') + rect(130, 620, 90, 6, c.dark, 'fill-opacity="0.3"') + rect(171, 470, 8, 90, c.dark) +
    path("M135 470 L215 470 L195 400 L155 400Z", c.accent) + `<ellipse cx="175" cy="520" rx="90" ry="60" fill="#fff6e0" fill-opacity="0.18"/>` +
    // art
    rect(420, 190, 240, 130, c.sky2, 'rx="6" stroke="' + c.dark + '" stroke-width="8"') + path("M430 310 L510 240 L570 290 L610 255 L650 310Z", c.plant) +
    plantPot(980, 720, c, 0.9);
}

function kitchen(home) {
  const { c } = home;
  let s = skyDefs(c) + rect(0, 0, W, H, c.wall) + rect(0, 720, W, 180, c.floor) +
    // upper cabinets + window + backsplash
    rect(80, 140, 300, 170, c.wood, 'rx="8"') + rect(820, 140, 300, 170, c.wood, 'rx="8"') + windowView(450, 130, 300, 200, c, home) +
    `<line x1="230" y1="150" x2="230" y2="300" stroke="${c.dark}" stroke-opacity="0.3" stroke-width="4"/><line x1="970" y1="150" x2="970" y2="300" stroke="${c.dark}" stroke-opacity="0.3" stroke-width="4"/>` +
    rect(80, 330, 1040, 120, c.sky2, 'fill-opacity="0.6"');
  for (let x = 80; x < 1120; x += 52) s += `<line x1="${x}" y1="330" x2="${x}" y2="450" stroke="${c.wall}" stroke-width="3"/>`;
  s += rect(60, 450, 1080, 24, c.dark) + rect(80, 474, 1040, 246, c.fabric) +
    [80, 340, 600, 860].map((x) => rect(x + 18, 494, 224, 200, c.fabric, `rx="6" stroke="${c.dark}" stroke-opacity="0.25" stroke-width="4"`) + rect(x + 110, 580, 40, 8, c.dark, 'rx="4"')).join("") +
    // island
    rect(300, 600, 600, 20, c.wood) + rect(320, 620, 560, 120, c.wall, `stroke="${c.dark}" stroke-opacity="0.15"`) +
    // pendants
    [450, 600, 750].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="90" stroke="${c.dark}" stroke-width="3"/>` + path(`M${x - 34} 120 Q${x} 70 ${x + 34} 120Z`, c.accent) + circle(x, 124, 8, "#fff6e0")).join("") +
    // decor
    circle(380, 430, 18, c.accent) + rect(880, 400, 30, 50, c.plant, 'rx="6"') + rect(940, 380, 22, 70, c.wood, 'rx="4"') + plantPot(1060, 450, c, 0.6);
  return s;
}

function bathroom(home) {
  const { c } = home;
  let s = skyDefs(c) + rect(0, 0, W, H, c.wall) + rect(0, 700, W, 200, c.floor);
  for (let y = 0; y < 700; y += 60) s += `<line x1="0" y1="${y}" x2="560" y2="${y}" stroke="${c.sky1}" stroke-opacity="0.6" stroke-width="3"/>`;
  s += rect(0, 0, 560, 700, c.sky1, 'fill-opacity="0.25"') +
    // tub + shower
    rect(60, 520, 460, 170, "#fffdf9", `rx="50" stroke="${c.dark}" stroke-opacity="0.15" stroke-width="4"`) + rect(80, 690, 20, 24, c.dark) + rect(480, 690, 20, 24, c.dark) +
    rect(440, 140, 12, 380, c.dark, 'fill-opacity="0.7"') + rect(380, 130, 100, 16, c.dark, 'rx="8" fill-opacity="0.7"') + circle(390, 160, 30, c.dark, 'fill-opacity="0.6"') +
    // mirror + vanity
    `<ellipse cx="850" cy="300" rx="130" ry="170" fill="${c.sky2}" stroke="${c.wood}" stroke-width="14"/>` +
    path("M760 260 L830 200 M790 340 L900 230", "none", `stroke="#fffdf9" stroke-width="10" stroke-linecap="round" stroke-opacity="0.7"`) +
    rect(680, 520, 340, 24, c.wood) + rect(700, 544, 300, 150, c.wood, 'fill-opacity="0.85"') + `<ellipse cx="850" cy="520" rx="80" ry="16" fill="#fffdf9"/>` +
    rect(843, 470, 14, 50, c.dark, 'fill-opacity="0.7"') + rect(840, 600, 20, 8, c.dark, 'rx="4"') +
    // towel + plant
    rect(1060, 300, 90, 10, c.dark) + rect(1070, 310, 70, 180, c.accent, 'rx="6"') + plantPot(620, 700, c, 0.7) + circle(760, 505, 14, c.plant);
  return s;
}

function view(home) {
  const { c } = home;
  let s = skyDefs(c) + rect(0, 0, W, H, "url(#sky)");
  if (home.view === "beach") {
    s += circle(840, 330, 90, "#fff3d6", 'fill-opacity="0.9"') + rect(0, 430, W, 260, c.sea) +
      [470, 520, 580].map((y, i) => `<path d="M${60 + i * 90} ${y} q 60 -14 120 0 t 120 0" stroke="#fffdf9" stroke-opacity="0.5" stroke-width="5" fill="none"/>`).join("") +
      path("M0 640 Q 400 600 1200 660 V900 H0Z", c.land) + path("M0 650 Q 400 610 1200 670", "none", 'stroke="#fffdf9" stroke-width="8" stroke-opacity="0.6"') +
      path("M700 430 L760 400 L820 430Z", c.dark, 'fill-opacity="0.35"') + trees("palm", c, [[140, 760, 1.3], [1080, 790, 1.1]]);
  } else if (home.view === "mountains") {
    s += circle(880, 220, 60, "#fbf6e8") + path("M0 470 L180 300 L360 430 L560 260 L780 440 L980 300 L1200 420 V900 H0Z", c.sea, 'fill-opacity="0.55"') +
      path("M0 600 L240 420 L470 560 L700 400 L960 580 L1200 470 V900 H0Z", c.land) +
      rect(0, 520, W, 50, "#ffffff", 'fill-opacity="0.35"') +
      [[100, 860, 1.4], [260, 900, 1.1], [420, 880, 1], [780, 880, 1.1], [960, 900, 1.3], [1120, 870, 1.2], [600, 900, 0.8]]
        .map(([x, b, k]) => pine(x, b, k, c.dark, c.wood)).join("");
  } else if (home.view === "lake") {
    s += circle(300, 210, 55, "#fbf6e8") + path("M0 470 Q 300 430 600 460 T 1200 450 V600 H0Z", c.land, 'fill-opacity="0.6"') +
      rect(0, 480, W, 260, c.sea) + path("M430 560 L560 430 Q 600 410 640 430 L770 560Z", c.dark, 'fill-opacity="0.55"') +
      path("M470 560 L590 470 L700 560Z", c.land) + `<ellipse cx="600" cy="600" rx="170" ry="14" fill="#fffdf9" fill-opacity="0.25"/>` +
      path("M0 740 Q 300 690 600 720 T 1200 700 V900 H0Z", c.plant) + trees("mixed", c, [[150, 820, 1], [1061, 830, 1.1]]);
  } else {
    s += circle(260, 260, 70, "#fbd9b8", 'fill-opacity="0.9"') + rect(0, 600, W, 300, c.dark);
    const b = [[40, 140, 300], [190, 110, 420], [310, 160, 260], [480, 120, 520], [610, 150, 380], [770, 110, 460], [890, 170, 300], [1070, 120, 400]];
    b.forEach(([x, w, h], i) => {
      s += rect(x, 700 - h, w, h + 200, i % 2 ? c.fabric : c.sea);
      for (let y = 730 - h; y < 680; y += 40) for (let xx = x + 14; xx < x + w - 20; xx += 34) if ((xx * 7 + y) % 5 > 2) s += rect(xx, y, 14, 16, "#f6d9a8", 'fill-opacity="0.55"');
    });
    s += rect(0, 700, W, 200, c.dark) + rect(0, 760, W, 8, c.accent, 'fill-opacity="0.6"');
  }
  return s;
}

const scenes = [exterior, living, bedroom, kitchen, bathroom, view];

let total = 0;
for (const home of homes) {
  const dir = join(root, "public", "placeholders", home.slug);
  mkdirSync(dir, { recursive: true });
  scenes.forEach((scene, i) => {
    const room = rooms[i];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Placeholder illustration: ${room}">` +
      `<title>Placeholder photo: ${room}</title>${scene(home)}${label(room)}</svg>\n`;
    const file = join(dir, `${i + 1}.svg`);
    writeFileSync(file, svg);
    total++;
    if (svg.length > 15000) console.warn(`warning: ${file} is ${svg.length} bytes`);
  });
}
console.log(`Wrote ${total} placeholder SVGs to public/placeholders/`);
