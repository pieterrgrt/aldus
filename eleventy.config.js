import markdownItFootnote from "markdown-it-footnote";
import { mkdir, writeFile } from "node:fs/promises";
import { inTaal } from "./lib/in-taal.js";
import { deelbeeldPng, ogPng } from "./lib/deelbeeld.js";
import teksten from "./src/_data/teksten.js";

// Datums per taal: „20 november 2025” en "20 November 2025".
const datumNotatie = Object.fromEntries(
  Object.entries(teksten).map(([taal, t]) => [
    taal,
    new Intl.DateTimeFormat(t.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
  ])
);

// Datum als beeld: „23.11”.
const dagMaand = (d) => `${d.getUTCDate()}.${d.getUTCMonth() + 1}`;

export default function (eleventyConfig) {
  const stukkenPerTaal = new Map();

  // Lettertypes rechtstreeks uit de npm-pakketten (licenties: lib/fonts/), zodat er niets van een CDN komt.
  const fontDir = "node_modules/@fontsource-variable/source-serif-4/files";
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2": "fonts/archivo.woff2",
    [`${fontDir}/source-serif-4-latin-opsz-normal.woff2`]: "fonts/source-serif-4-normal.woff2",
    [`${fontDir}/source-serif-4-latin-opsz-italic.woff2`]: "fonts/source-serif-4-italic.woff2",
  });
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/merk");
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg", "src/favicon-32.png": "favicon-32.png", "src/apple-touch-icon.png": "apple-touch-icon.png", "src/favicon.ico": "favicon.ico", "src/icon-192.png": "icon-192.png", "src/icon-512.png": "icon-512.png", "src/manifest.json": "manifest.json" });
  // Voor de server: /health geeft 200 zolang de site gebouwd en online is.
  eleventyConfig.addPassthroughCopy({ "src/health": "health" });
  eleventyConfig.addWatchTarget("src/css/");

  eleventyConfig.amendLibrary("md", (md) => md.use(markdownItFootnote));

  // Concepten zie je tijdens `npm start`, maar ze komen niet op de echte site (`npm run build`).
  // Het consultancy-gedeelte blijft offline tot `klaar: true` in src/_data/consultancy.js,
  // de nieuwsbriefpagina tot de lijst-UUID in src/_data/nieuwsbrief.js staat,
  // de winkel tot `klaar: true` in src/_data/winkel.js,
  // de voorwaarden tot `voorwaardenKlaar: true` in src/_data/juridisch.js.
  eleventyConfig.addPreprocessor("concepten", "*", (data) => {
    if (process.env.ELEVENTY_RUN_MODE !== "build") return;
    if (data.concept) return false;
    if (data.onderdeel === "consultancy" && !data.consultancy.klaar) return false;
    if (data.onderdeel === "nieuwsbrief" && !inTaal(data.nieuwsbrief, data.taal).lijst) return false;
    if (data.onderdeel === "winkel" && !data.winkel.klaar) return false;
    if (data.onderdeel === "voorwaarden" && !data.juridisch.voorwaardenKlaar) return false;
  });

  // Per taal: stukken_nl uit src/stukken/, stukken_en uit src/en/stukken/, enzovoort.
  for (const taal of Object.keys(teksten)) {
    const map = taal === "nl" ? "src" : `src/${taal}`;

    // Alle stukken, nieuwste eerst. Onthouden voor de deelbeelden (zie eleventy.after).
    eleventyConfig.addCollection(`stukken_${taal}`, (api) => {
      const stukken = api.getFilteredByGlob(`${map}/stukken/*.md`).sort((a, b) => b.date - a.date);
      stukkenPerTaal.set(taal, stukken);
      return stukken;
    });
    // Consultancyprojecten, nieuwste eerst.
    eleventyConfig.addCollection(`projecten_${taal}`, (api) =>
      api.getFilteredByGlob(`${map}/consultancy/*.md`).sort((a, b) => b.date - a.date)
    );
    // Producten in de winkel, op `volgorde`.
    eleventyConfig.addCollection(`producten_${taal}`, (api) =>
      api.getFilteredByGlob(`${map}/winkel/*.md`).sort((a, b) => (a.data.volgorde ?? 99) - (b.data.volgorde ?? 99))
    );
  }

  // Per stuk een eigen deelbeeld (og:image) met titel en datum: <url>deelbeeld.png.
  // De andere pagina's delen og.png.
  eleventyConfig.on("eleventy.after", async ({ directories }) => {
    await writeFile(`${directories.output}og.png`, ogPng());
    for (const stukken of stukkenPerTaal.values()) {
      for (const stuk of stukken) {
        if (!stuk.url) continue;
        const map = `${directories.output}${stuk.url}`;
        await mkdir(map, { recursive: true });
        const png = deelbeeldPng({ titel: stuk.data.title, dag: dagMaand(stuk.date), jaar: String(stuk.date.getUTCFullYear()) });
        await writeFile(`${map}deelbeeld.png`, png);
      }
    }
  });

  eleventyConfig.addFilter("datum", (d, taal = "nl") => datumNotatie[taal].format(d));
  eleventyConfig.addFilter("isoDatum", (d) => d.toISOString().slice(0, 10));
  eleventyConfig.addFilter("dagMaand", dagMaand);
  eleventyConfig.addFilter("jaar", (d) => d.getUTCFullYear());
  eleventyConfig.addFilter("eerste", (arr, n) => arr.slice(0, n));

  eleventyConfig.addFilter("metOnderwerp", (stukken, slug) => stukken.filter((s) => s.data.onderwerp === slug));
  eleventyConfig.addFilter("metTitel", (lijst, titel) => lijst.find((x) => x.titel === titel));
  // Zoekt een onderwerp of stuk op zijn slug. Een onbekende slug is een tikfout: dan stopt de bouw.
  eleventyConfig.addFilter("metSlug", (lijst, slug) => {
    const gevonden = lijst.find((x) => (x.slug ?? x.fileSlug) === slug);
    if (!gevonden) throw new Error(`Onbekende slug: ${slug}`);
    return gevonden;
  });
  // De twee stukken over hetzelfde onderwerp die in tijd het dichtst bij dit stuk liggen.
  eleventyConfig.addFilter("verwant", (stukken, url, slug) => {
    const dit = stukken.find((s) => s.url === url);
    const afstand = (s) => Math.abs(s.date - dit.date);
    return stukken.filter((s) => s !== dit && s.data.onderwerp === slug).sort((a, b) => afstand(a) - afstand(b)).slice(0, 2);
  });
  // De termijn die op de dag van de bouw het laatst is ingegaan; js/molen.js kijkt naar de dag van nu.
  eleventyConfig.addFilter("laatstIngegaan", (termijnen) => termijnen.findLast((x) => x.datum <= new Date()) ?? termijnen[0]);

  // Per jaar groeperen voor een overzicht: [[2026, [...]], [2025, [...]]].
  eleventyConfig.addFilter("perJaar", (stukken, veld = "date") => {
    const groepen = new Map();
    for (const stuk of stukken) {
      const jaar = stuk[veld].getUTCFullYear();
      if (!groepen.has(jaar)) groepen.set(jaar, []);
      groepen.get(jaar).push(stuk);
    }
    return [...groepen];
  });

  // Relatieve links en afbeeldingen absoluut maken, voor de RSS-feed: href="/x" → href="https://alduslab.eu/x".
  eleventyConfig.addFilter("absoluteLinks", (html, basis) =>
    String(html).replace(/(\s(?:href|src))="\/(?!\/)/g, `$1="${basis}/`)
  );
  // Datum en tijd voor Atom: 2026-08-02T00:00:00Z.
  eleventyConfig.addFilter("atomDatum", (d) => d.toISOString().replace(/\.\d{3}Z$/, "Z"));

  // Geschatte leestijd op basis van ca. 230 woorden per minuut.
  eleventyConfig.addFilter("leestijd", (html) => {
    const woorden = String(html).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(woorden / 230));
  });
}

export const config = {
  dir: {
    input: "src",
    includes: "_includes",
    data: "_data",
    output: "_site",
  },
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
};
