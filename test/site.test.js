// Basistests op de gebouwde site. Eerst `npm run build`, dan `npm test` (of in één keer: `npm run controleer`).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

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
  "portfolio/index.html",
  "404.html",
  "en/index.html",
  "en/articles/index.html",
  "en/search/index.html",
  "en/shop/index.html",
  "en/consulting/index.html",
  "en/portfolio/index.html",
  "en/404.html",
  "over/index.html",
  "colofon/index.html",
  "privacy/index.html",
  "en/about/index.html",
  "en/colophon/index.html",
  "en/privacy/index.html",
];

for (const route of routes) {
  test(`/${route.replace(/index\.html$/, "")} is een volledige pagina`, () => {
    const html = pagina(route);
    assert.match(html, /<!doctype html>/i);
    assert.match(html, /<title>[^<]+<\/title>/);
  });
}

test("de homepage linkt naar de stukken", () => {
  assert.match(pagina("index.html"), /href="\/stukken\//);
});

test("de Engelse homepage is Engels", () => {
  assert.match(pagina("en/index.html"), /<html[^>]+lang="en"/);
});

test("de zoekindex van Pagefind is gebouwd", () => {
  assert.ok(existsSync(new URL("../_site/pagefind/pagefind.js", import.meta.url)));
});

// Alle gebouwde HTML-pagina's, voor de controles hieronder.
import { readdirSync } from "node:fs";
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
    assert.match(html, /<meta property="og:image" content="https:\/\/alduslab\.eu\/og\.png">/, f);
    assert.match(html, /<link rel="alternate" type="application\/atom\+xml"/, f);
  }
  assert.ok(existsSync(new URL("../_site/og.png", import.meta.url)));
});

test("de voet linkt naar over, colofon, privacy en de persoonlijke site", () => {
  const html = pagina("index.html");
  for (const href of ["/over/", "/colofon/", "/privacy/", "/feed.xml", "https://pieter.regoort.me/nl/"]) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  assert.ok(pagina("en/index.html").includes('href="/en/about/"'));
});

for (const feed of ["feed.xml", "en/feed.xml"]) {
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
  assert.match(pagina("en/404.html"), /href="\/en\/search\/"/);
});

test("de concept-voorwaarden staan niet op de echte site", () => {
  assert.ok(!existsSync(new URL("../_site/voorwaarden/index.html", import.meta.url)));
});
