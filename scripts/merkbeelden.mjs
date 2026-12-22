// Maakt de PNG's van het merk opnieuw: favicon-32, apple-touch-icon en de kop van de nieuwsbrief.
// Draaien na een wijziging aan het merk, na docs/merk/komma/maak.py: node scripts/merkbeelden.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { nieuwsbriefkopPng, png } from "../lib/deelbeeld.js";

const src = new URL("../src/", import.meta.url);
const favicon = readFileSync(new URL("favicon.svg", src), "utf8");
writeFileSync(new URL("favicon-32.png", src), png(favicon, 32));
writeFileSync(new URL("apple-touch-icon.png", src), png(favicon, 180));
writeFileSync(new URL("merk/aldus-nieuwsbriefkop-1200.png", src), nieuwsbriefkopPng());
