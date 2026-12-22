// Beelden uit de huisstijl, als PNG: het deelbeeld per stuk (titel en datum), het algemene
// deelbeeld og.png (beide 1200×630, na de build gemaakt in eleventy.config.js), en via
// scripts/merkbeelden.mjs de app-iconen en de kop van de nieuwsbrief.
import { Resvg } from "@resvg/resvg-js";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const lees = (pad) => readFileSync(new URL(pad, import.meta.url), "utf8");
const fontFiles = ["Archivo-Black.ttf", "Archivo-Bold.ttf"].map((f) =>
  fileURLToPath(new URL(`./fonts/${f}`, import.meta.url))
);
const fontOpties = { fontFiles, loadSystemFonts: false, defaultFontFamily: "Archivo" };

const BREED = 1200;
const HOOG = 630;
const MARGE = 56;
const TEKSTBREEDTE = BREED - 2 * MARGE;
const BAND = 418; // hier begint het blauwe vlak
const BLAUW = "#0d3793";
const GEEL = "#ffd800";

// Merk uit de kop: de komma van komma's (166×248) en het woord (182×52).
const KOMMA = lees("../src/merk/aldus-komma-wit.svg").match(/<g fill="#fff">.*<\/g>/s)[0];
const WOORD = lees("../src/_includes/partials/kommawoord.njk").match(/ d="([^"]+)"/)[1];

// Het merk in wit met de linkerbovenhoek op (x, y); `em` is de lettergrootte uit style.css (.merk).
function merk(x, y, em) {
  const k = (2.5 * em) / 248;
  const w = (1.4 * em) / 52;
  const wx = x + 166 * k + 0.45 * em;
  return `<g transform="translate(${x + 92 * k} ${y + 128 * k}) scale(${k})">${KOMMA}</g>
<svg x="${wx}" y="${y + 0.58 * em}" width="${182 * w}" height="${52 * w}" viewBox="37 36 182 52"><path fill="#fff" d="${WOORD}"/></svg>`;
}

// Stekkergat met kabel; de kabel verlaat het beeld aan de onderkant.
function kabel(x, y, naarX) {
  const d = `M${x} ${y}C${x + 80} ${y} ${naarX} ${y + 10} ${naarX - 6} ${HOOG + 30}`;
  return `<circle cx="${x}" cy="${y}" r="36" fill="#000" stroke="#b9c6e8" stroke-width="16"/>
<g fill="none" stroke-linecap="round"><path d="${d}" stroke="#000" stroke-width="32"/><path d="${d}" stroke="${GEEL}" stroke-width="22"/></g>`;
}

const escape = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const zwart = (grootte) => `font-family="Archivo" font-weight="900" font-size="${grootte}" letter-spacing="${-0.025 * grootte}" word-spacing="${0.06 * grootte}"`;

// Breedte van een regel in px, gemeten met dezelfde letter als in het beeld.
export function breedte(tekst, grootte) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="200"><text x="0" y="150" ${zwart(grootte)}>${escape(tekst)}</text></svg>`;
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

// Grootste lettergrootte waarbij de titel onder elkaar in het witte vlak past en geen woord
// breder is dan het beeld (lange samenstellingen).
export function zetTitel(titel) {
  for (const grootte of [112, 100, 88, 76, 66, 58, 50, 42, 34]) {
    const r = regels(titel, grootte);
    const past = r.length * grootte <= BAND - 2 * MARGE + 30 && r.every((x) => breedte(x, grootte) <= TEKSTBREEDTE);
    if (past) return { grootte, regels: r };
  }
  return { grootte: 28, regels: regels(titel, 28) };
}

const doek = (breed, hoog, inhoud) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${breed}" height="${hoog}" viewBox="0 0 ${breed} ${hoog}">${inhoud}</svg>`;
export const png = (svg, breed) =>
  new Resvg(svg, { font: fontOpties, fitTo: breed ? { mode: "width", value: breed } : { mode: "original" } }).render().asPng();

export function deelbeeldSvg({ titel, dag, jaar }) {
  const { grootte, regels: r } = zetTitel(titel);
  const tspans = r
    .map((regel, i) => `<tspan x="${MARGE - 4}" y="${Math.round(MARGE + grootte * (0.74 + i))}">${escape(regel)}</tspan>`)
    .join("");
  const jaarX = MARGE + breedte(dag, 150) + 22;
  return doek(BREED, HOOG, `<rect width="${BREED}" height="${HOOG}" fill="#fff"/>
<text ${zwart(grootte)} fill="#000">${tspans}</text>
<rect y="${BAND}" width="${BREED}" height="${HOOG - BAND}" fill="${BLAUW}"/>
<text x="${MARGE - 6}" y="578" ${zwart(150)} fill="#fff">${escape(dag)}</text>
<text x="${jaarX}" y="578" font-family="Archivo" font-weight="700" font-size="34" fill="#fff">${escape(jaar)}</text>
${kabel(670, BAND + 106, 780)}
${merk(846, BAND + 51, 42)}`);
}
export const deelbeeldPng = (gegevens) => png(deelbeeldSvg(gegevens));

// og.png: voor alle pagina's die geen stuk zijn.
export const ogPng = () =>
  png(doek(BREED, HOOG, `<rect width="${BREED}" height="${HOOG}" fill="${BLAUW}"/>${merk(MARGE - 10, 120, 128)}${kabel(1040, 96, 1140)}`));

// Kop van de nieuwsbrief: het merk wit op een blauw vlak, 1200×260 (toont op 600×130).
export const nieuwsbriefkopPng = () =>
  png(doek(BREED, 260, `<rect width="${BREED}" height="260" fill="${BLAUW}"/>${merk(48, 40, 72)}`));
