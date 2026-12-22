// Maakt de beelden van het merk opnieuw: favicon-32, favicon.ico, apple-touch-icon, de app-iconen
// (icon-192/512, ronde hoeken) en de kop van de nieuwsbrief.
// Draaien na een wijziging aan het merk, na docs/merk/komma/maak.py: node scripts/merkbeelden.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { nieuwsbriefkopPng, png } from "../lib/deelbeeld.js";

/** Een .ico met PNG's erin, voor browsers en startpagina's die /favicon.ico vragen. */
function ico(maten) {
  const beelden = maten.map((px) => png(favicon, px));
  const kop = Buffer.alloc(6 + 16 * maten.length);
  kop.writeUInt16LE(1, 2);
  kop.writeUInt16LE(maten.length, 4);
  let plek = kop.length;
  beelden.forEach((beeld, i) => {
    const o = 6 + 16 * i;
    kop.writeUInt8(maten[i], o);
    kop.writeUInt8(maten[i], o + 1);
    kop.writeUInt16LE(1, o + 4);
    kop.writeUInt16LE(32, o + 6);
    kop.writeUInt32LE(beeld.length, o + 8);
    kop.writeUInt32LE(plek, o + 12);
    plek += beeld.length;
  });
  return Buffer.concat([kop, ...beelden]);
}

const src = new URL("../src/", import.meta.url);
const favicon = readFileSync(new URL("favicon.svg", src), "utf8");
writeFileSync(new URL("favicon-32.png", src), png(favicon, 32));
writeFileSync(new URL("apple-touch-icon.png", src), png(favicon, 180));
const rond = favicon.replace('<rect width="256" height="256"', '<rect width="256" height="256" rx="60"');
for (const px of [192, 512]) writeFileSync(new URL(`icon-${px}.png`, src), png(rond, px));
writeFileSync(new URL("favicon.ico", src), ico([16, 32, 48]));
writeFileSync(new URL("merk/aldus-nieuwsbriefkop-1200.png", src), nieuwsbriefkopPng());
