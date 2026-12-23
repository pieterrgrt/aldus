// Basistests op de gebouwde site. Eerst `npm run build`, dan `npm test` (of in één keer: `npm run controleer`).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { readdirSync } from "node:fs";
import { breedte, zetTitel } from "../lib/deelbeeld.js";
import onderwerpen from "../src/_data/onderwerpen.js";
import termijnen from "../src/_data/termijnen.js";

const pagina = (pad) => readFileSync(new URL(`../_site/${pad}`, import.meta.url), "utf8");

test("/health bestaat en zegt ok", () => {
  assert.equal(pagina("health").trim(), "ok");
});

// De belangrijkste adressen, in beide talen.
const routes = [
  "index.html",
  "stukken/index.html",
  "zoeken/index.html",
  "wat-geldt-wanneer/index.html",
  "onderwerp/ai-regels/index.html",
  "winkel/index.html",
  "consultancy/index.html",
  "404.html",
  "over/index.html",
  "colofon/index.html",
  "privacy/index.html",
  "impressum/index.html",
  "contact/index.html",
];

for (const route of routes) {
  test(`/${route.replace(/index\.html$/, "")} is een volledige pagina`, () => {
    const html = pagina(route);
    assert.match(html, /<!doctype html>/i);
    assert.match(html, /<title>[^<]+<\/title>/);
  });
}

test("geen stuk slaat een kopniveau over", () => {
  const map = new URL("../_site/stukken/", import.meta.url);
  for (const naam of readdirSync(map, { withFileTypes: true })) {
    if (!naam.isDirectory()) continue;
    const pad = `stukken/${naam.name}/index.html`;
    if (!existsSync(new URL(`../_site/${pad}`, import.meta.url))) continue;
    const html = pagina(pad);
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    let vorige = 1;
    for (const [, n] of main.matchAll(/<h([1-6])[\s>]/g)) {
      assert.ok(Number(n) <= vorige + 1, `${pad}: h${vorige} gevolgd door h${n}`);
      vorige = Number(n);
    }
  }
});

test("elke pagina begint met een skiplink naar #inhoud", () => {
  for (const route of routes) {
    const html = pagina(route);
    const body = html.slice(html.indexOf("<body"));
    assert.match(body, /^<body[^>]*>\s*<a class="naar-inhoud" href="#inhoud">/, route);
    assert.match(html, /<main id="inhoud">/, route);
  }
});

test("de homepage linkt naar de stukken", () => {
  assert.match(pagina("index.html"), /href="\/stukken\//);
});

// De rolodex heeft één kaart per termijn (_data/termijnen.js); zonder JavaScript staat er één als gewone link.
test("de rolodex heeft een kaart per termijn, op volgorde van datum", () => {
  const html = pagina("index.html");
  const molen = html.slice(html.indexOf('<section class="molen"'), html.indexOf("</section>"));
  const kaarten = [...molen.matchAll(/<li><a href="([^"]+)" data-iso="([^"]+)"/g)];
  assert.equal(kaarten.length, termijnen.lijst.length);
  for (const [, url] of kaarten) assert.ok(existsSync(new URL(`../_site${url}index.html`, import.meta.url)), url);
  const datums = kaarten.map((k) => k[2]);
  assert.deepEqual(datums, [...datums].sort());
  assert.match(molen, /<p class="molen-titel"><a href="\/stukken\/[^"]+">[^<]+<\/a>/);
});

test("elke termijn past op de kaart, heeft een wettekst als bron en staat op /wat-geldt-wanneer/", () => {
  const html = pagina("wat-geldt-wanneer/index.html");
  for (const { titel, regel, bron, uitleg } of termijnen.lijst) {
    assert.ok(titel.length <= 52, `te lang voor de kaart: ${titel}`);
    assert.match(bron, /^https:\/\/eur-lex\.europa\.eu\/eli\//, titel);
    for (const tekst of [titel, regel, uitleg]) assert.ok(html.includes(tekst), tekst);
  }
});

test("elk stuk staat bij precies één onderwerp en verwijst naar andere stukken", () => {
  const stukken = htmlPaginas.filter((f) => /^stukken\/[^/]+\/index\.html$/.test(f));
  const overzichten = onderwerpen.map((o) => pagina(`onderwerp/${o.slug}/index.html`));
  for (const f of stukken) {
    const url = `/${f.replace("index.html", "")}`;
    assert.equal(overzichten.filter((html) => html.includes(`class="naam" href="${url}"`)).length, 1, url);
    const html = pagina(f);
    const verwant = html.slice(html.indexOf('id="verwant"'));
    const links = [...verwant.matchAll(/class="naam" href="(\/stukken\/[^"]+)"/g)].map((m) => m[1]);
    assert.equal(links.length, 2, url);
    assert.ok(!links.includes(url), url);
  }
});

test("een opdracht onder een stuk bestaat op de consultancypagina", () => {
  const consultancy = pagina("consultancy/index.html");
  let gevonden = 0;
  for (const f of htmlPaginas.filter((f) => f.startsWith("stukken/"))) {
    const anker = pagina(f).match(/href="\/consultancy\/#([^"]+)"/)?.[1];
    if (!anker) continue;
    gevonden++;
    assert.ok(consultancy.includes(`id="${anker}"`), `${f}: ${anker}`);
  }
  const bron = new URL("../src/stukken/", import.meta.url);
  const verwacht = readdirSync(bron).filter((f) => /^opdracht: /m.test(readFileSync(new URL(f, bron), "utf8"))).length;
  assert.equal(gevonden, verwacht);
});

test("de site is alleen Nederlands", () => {
  assert.match(pagina("index.html"), /<html[^>]+lang="nl"/);
  assert.ok(!existsSync(new URL("../_site/en/", import.meta.url)), "er staat nog een /en/-map");
});

test("de zoekindex van Pagefind is gebouwd", () => {
  assert.ok(existsSync(new URL("../_site/pagefind/pagefind.js", import.meta.url)));
});

// Alle gebouwde HTML-pagina's, voor de controles hieronder.
const htmlPaginas = readdirSync(new URL("../_site/", import.meta.url), { recursive: true })
  .filter((f) => f.endsWith(".html") && !f.startsWith("pagefind"));

test("geen inline scripts (de CSP in docker/nginx.conf staat ze niet toe)", () => {
  for (const f of htmlPaginas) {
    const inline = pagina(f).match(/<script(?![^>]*\bsrc=)(?![^>]*type="application\/ld\+json")[^>]*>/g);
    assert.equal(inline, null, `inline script in ${f}`);
  }
});

test("elke pagina heeft Open Graph-gegevens en een link naar de feed", () => {
  for (const f of htmlPaginas) {
    const html = pagina(f);
    assert.match(html, /<meta property="og:title" content="[^"]+">/, f);
    assert.match(html, /<meta property="og:image" content="https:\/\/alduslab\.eu\/(og\.png|stukken\/[^"\/]+\/deelbeeld\.png)">/, f);
    assert.match(html, /<link rel="alternate" type="application\/atom\+xml"/, f);
  }
  assert.ok(existsSync(new URL("../_site/og.png", import.meta.url)));
});

test("de voet linkt naar over, colofon, privacy en de persoonlijke site", () => {
  const html = pagina("index.html");
  for (const href of ["/over/", "/colofon/", "/impressum/", "/contact/", "/privacy/", "/feed.xml", "https://pieter.regoort.me/nl/"]) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
});

for (const feed of ["feed.xml"]) {
  test(`/${feed} is een Atom-feed met de stukken`, () => {
    const xml = pagina(feed);
    assert.match(xml, /^<\?xml/);
    assert.match(xml, /<feed xmlns="http:\/\/www\.w3\.org\/2005\/Atom"/);
    assert.match(xml, /<entry>/);
    assert.doesNotMatch(xml, /href="\/(?!\/)/, "relatieve links in de feed");
  });
}

test("sitemap en robots.txt", () => {
  assert.match(pagina("sitemap.xml"), /<loc>https:\/\/alduslab\.eu\/stukken\/witruimte\/<\/loc>/);
  assert.doesNotMatch(pagina("sitemap.xml"), /404/);
  assert.match(pagina("robots.txt"), /Sitemap: https:\/\/alduslab\.eu\/sitemap\.xml/);
});

test("de 404-pagina wijst naar zoeken", () => {
  assert.match(pagina("404.html"), /href="\/zoeken\/"/);
});

test("de concept-voorwaarden staan niet op de echte site", () => {
  assert.ok(!existsSync(new URL("../_site/voorwaarden/index.html", import.meta.url)));
});

// Synoptikon en Wunderkammer staan voorlopig niet in de winkel (concept: true).
test("Synoptikon en Wunderkammer staan niet in de winkel", () => {
  for (const product of ["synoptikon", "wunderkammer"]) {
    assert.ok(!existsSync(new URL(`../_site/winkel/${product}/index.html`, import.meta.url)));
    assert.doesNotMatch(pagina("winkel/index.html"), new RegExp(`/winkel/${product}/`));
  }
});

// Elk stuk heeft een eigen deelbeeld (1200×630 PNG) en verwijst ernaar in og:image.
for (const slug of readdirSync(new URL("../src/stukken/", import.meta.url))
  .filter((f) => f.endsWith(".md"))
  .map((f) => f.replace(/\.md$/, ""))) {
  if (!existsSync(new URL(`../_site/stukken/${slug}/index.html`, import.meta.url))) continue; // concept
  test(`/stukken/${slug}/ heeft een eigen deelbeeld`, () => {
    const png = readFileSync(new URL(`../_site/stukken/${slug}/deelbeeld.png`, import.meta.url));
    assert.equal(png.toString("latin1", 1, 4), "PNG");
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
    assert.match(pagina(`stukken/${slug}/index.html`), new RegExp(`og:image" content="[^"]*/stukken/${slug}/deelbeeld\\.png"`));
  });
}

test("lange woorden en lange titels passen op het deelbeeld", () => {
  for (const titel of [
    "Verantwoordelijkheid",
    "De gegevensbeschermingseffectbeoordeling",
    "Wat de Commissie voorstelt voor aanbestedende diensten, wat de Raad ervan maakte en waarom dat voor gemeenten uitmaakt",
  ]) {
    const { grootte, regels } = zetTitel(titel);
    for (const regel of regels) assert.ok(breedte(regel, grootte) <= 1088, `"${regel}" is te breed op ${grootte} px`);
    assert.ok(regels.length * grootte <= 336, `"${titel}" is te hoog`);
    assert.equal(regels.join(" "), titel);
  }
});

test("pagina's zonder stuk houden og.png", () => {
  assert.match(pagina("index.html"), /og:image" content="[^"]*\/og\.png"/);
});

// De winkel verkoopt ook aan consumenten; die moeten zien hoe een bestelling loopt en dat ze kunnen herroepen.
test("de winkel en elk product dat te koop is, noemen consumenten en herroeping", () => {
  for (const pad of ["winkel/index.html", "winkel/regelgevingsradar/index.html", "winkel/instelsessie/index.html", "winkel/teamsessie/index.html"]) {
    assert.match(pagina(pad), /organisaties en consumenten/, pad);
    assert.match(pagina(pad), /binnen veertien dagen herroepen/, pad);
  }
  assert.doesNotMatch(pagina("winkel/nieuwsbrief-verdieping/index.html"), /herroepen/);
  assert.match(pagina("winkel/regelgevingsradar/index.html"), /Aanvragen per mail/);
});
