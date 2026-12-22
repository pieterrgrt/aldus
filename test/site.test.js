// Basistests op de gebouwde site. Eerst `npm run build`, dan `npm test` (of in één keer: `npm run controleer`).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { readdirSync } from "node:fs";
import { breedte, zetTitel } from "../lib/deelbeeld.js";

const pagina = (pad) => readFileSync(new URL(`../_site/${pad}`, import.meta.url), "utf8");

test("/health bestaat en zegt ok", () => {
  assert.equal(pagina("health").trim(), "ok");
});

// De belangrijkste adressen, in beide talen.
const routes = [
  "index.html",
  "stukken/index.html",
  "zoeken/index.html",
  "winkel/index.html",
  "consultancy/index.html",
  "404.html",
  "over/index.html",
  "colofon/index.html",
  "privacy/index.html",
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

// De rolodex heeft één kaart per stuk; zonder JavaScript staat het nieuwste stuk er als gewone link.
test("de rolodex heeft een kaart per stuk, met de nieuwste in de kop", () => {
  const html = pagina("index.html");
  const molen = html.slice(html.indexOf('<section class="molen"'), html.indexOf("</section>"));
  const kaarten = [...molen.matchAll(/<li><a href="([^"]+)" data-dag="([\d.]+)" data-datum="[^"]+" data-iso="([^"]+)">/g)];
  const stukken = htmlPaginas.filter((f) => /^stukken\/[^/]+\/index\.html$/.test(f));
  assert.equal(kaarten.length, Math.min(30, stukken.length));
  for (const [, url] of kaarten) assert.ok(existsSync(new URL(`../_site${url}index.html`, import.meta.url)), url);
  const datums = kaarten.map((k) => k[3]);
  assert.deepEqual(datums, [...datums].sort().reverse());
  assert.ok(molen.includes(`<h2 class="molen-titel"><a href="${kaarten[0][1]}">`));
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
  for (const href of ["/over/", "/colofon/", "/privacy/", "/feed.xml", "https://pieter.regoort.me/nl/"]) {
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
