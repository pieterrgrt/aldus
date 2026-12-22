// Deelbeeld per stuk (1200×630): titel en datum in de huisstijl van og.png.
// Wordt na de build gemaakt (zie eleventy.config.js) en staat naast het stuk als deelbeeld.png.
import { Resvg } from "@resvg/resvg-js";
import { fileURLToPath } from "node:url";

const fontFiles = ["SourceSerif4-Bold.ttf", "SourceSerif4-It.ttf"].map((f) =>
  fileURLToPath(new URL(`./fonts/${f}`, import.meta.url))
);
const fontOpties = { fontFiles, loadSystemFonts: false, defaultFontFamily: "Source Serif 4" };

const BREED = 1200;
const HOOG = 630;
const LINKS = 96;
const TEKSTBREEDTE = BREED - 2 * LINKS;
const BLAUW = "#0d3793";
const INKT_ZACHT = "#555c70";
const PAPIER = "#faf9f7";

// Beeldmerk (aanhalingstekens) uit src/merk/aldus-beeldmerk.svg, viewBox 0 0 100 100.
const BEELDMERK =
  "M11.1 58.3 L31.1 58.3 L31.1 78.3 L18.9 91.7 L8.9 91.7 L16.7 78.3 L11.1 78.3Z M35.1 58.3 L55.1 58.3 L55.1 78.3 L42.9 91.7 L32.9 91.7 L40.7 78.3 L35.1 78.3Z M47.1 8.3 L67.1 8.3 L67.1 28.3 L54.9 41.7 L44.9 41.7 L52.7 28.3 L47.1 28.3Z M71.1 8.3 L91.1 8.3 L91.1 28.3 L78.9 41.7 L68.9 41.7 L76.7 28.3 L71.1 28.3Z";

const escape = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Breedte van een regel in px, gemeten met dezelfde letter als in het beeld.
function breedte(tekst, grootte) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="200"><text x="0" y="150" font-family="Source Serif 4" font-weight="700" font-size="${grootte}">${escape(tekst)}</text></svg>`;
  const box = new Resvg(svg, { font: fontOpties }).getBBox();
  return box ? box.width : 0;
}

// Woorden verdelen over regels die binnen de tekstbreedte passen.
function regels(titel, grootte) {
  const uit = [];
  let regel = "";
  for (const woord of titel.split(/\s+/)) {
    const proef = regel ? `${regel} ${woord}` : woord;
    if (regel && breedte(proef, grootte) > TEKSTBREEDTE) {
      uit.push(regel);
      regel = woord;
    } else {
      regel = proef;
    }
  }
  if (regel) uit.push(regel);
  return uit;
}

// Grootste lettergrootte waarbij de titel in hooguit drie regels past.
export function zetTitel(titel) {
  for (const grootte of [76, 66, 58, 50]) {
    const r = regels(titel, grootte);
    if (r.length <= 3) return { grootte, regels: r };
  }
  return { grootte: 50, regels: regels(titel, 50) };
}

export function deelbeeldSvg({ titel, datum, naam = "Aldus Lab" }) {
  const { grootte, regels: r } = zetTitel(titel);
  const regelafstand = Math.round(grootte * 1.15);
  // Titelblok verticaal tussen kopregel (boven) en datum (onder).
  const blokHoogte = regelafstand * (r.length - 1) + grootte;
  const top = 150 + (330 - blokHoogte) / 2 + grootte * 0.8;
  const tspans = r
    .map((regel, i) => `<tspan x="${LINKS}" y="${Math.round(top + i * regelafstand)}">${escape(regel)}</tspan>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${BREED}" height="${HOOG}" viewBox="0 0 ${BREED} ${HOOG}">
<rect width="${BREED}" height="${HOOG}" fill="${PAPIER}"/>
<g transform="translate(${LINKS - 6} 56) scale(0.64)"><path fill="${BLAUW}" d="${BEELDMERK}"/></g>
<text x="${LINKS + 64}" y="104" font-family="Source Serif 4" font-weight="700" font-size="34" fill="${BLAUW}">${escape(naam)}</text>
<text font-family="Source Serif 4" font-weight="700" font-size="${grootte}" fill="${BLAUW}">${tspans}</text>
<text x="${LINKS}" y="532" font-family="Source Serif 4" font-style="italic" font-size="34" fill="${INKT_ZACHT}">${escape(datum)}</text>
<rect y="600" width="${BREED}" height="30" fill="${BLAUW}"/>
</svg>`;
}

export function deelbeeldPng(gegevens) {
  return new Resvg(deelbeeldSvg(gegevens), { font: fontOpties, fitTo: { mode: "original" } }).render().asPng();
}
