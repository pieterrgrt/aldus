# Aldus

Een leessite. Elk artikel is een los Markdown-bestand; [Eleventy](https://www.11ty.dev/) maakt er pagina's van.

## Op je laptop draaien

Nodig: [Node.js](https://nodejs.org/) 18 of nieuwer.

```sh
npm install      # eenmalig
npm start        # site op http://localhost:8080, ververst bij elke wijziging
npm run build    # bouwt de site naar _site/
```

## Online

De site draait op de Contabo-server als Docker-container. Een push naar `main` is genoeg: GitHub Actions draait de tests en is dat groen, dan zet de server de nieuwe versie zelf online. Met de hand kan ook, met `./deploy/update.sh` op de server. Zie `docs/online-zetten.md`.

## Zoeken

`/zoeken/` doorzoekt alle stukken met [Pagefind](https://pagefind.app). De zoekindex ontstaat bij `npm run build` (na Eleventy) en komt in `_site/pagefind/`. Tijdens `npm start` is er geen index; wil je zoeken lokaal proberen, draai dan `npm run build` en daarna `npx pagefind --site _site --serve`.

## Nieuwsbrief

De nieuwsbrief gaat via Listmonk op nieuwsbrief.alduslab.eu, naast Nextcloud en Vaultwarden op de server. Het aanmeldformulier staat onder elk stuk, op de homepage en op `/nieuwsbrief/`; het verschijnt pas op de echte site als de lijst-UUID in `src/_data/nieuwsbrief.js` staat. Installatie, overstap van Substack en beheer: `docs/nieuwsbrief.md`.

Elke week kan `radar/` een regelgevingsradar maken uit je Miniflux-feeds, met de Claude-API, als startpunt voor de nieuwsbrief: `docs/radar.md`.

## Een stuk schrijven

Maak een nieuw bestand in `src/stukken/`, bijvoorbeeld `src/stukken/mijn-stuk.md`:

```markdown
---
title: Titel van het stuk
samenvatting: Eén zin die onder de titel en in het overzicht staat.
date: 2026-10-01
---

Hier begint de tekst. Gewone Markdown: *cursief*, **vet**, koppen met `##`,
citaten met `>`, en voetnoten.[^1]

[^1]: Zo werkt een voetnoot.
```

De bestandsnaam wordt het adres: `mijn-stuk.md` → `/stukken/mijn-stuk/`.
Het stuk verschijnt vanzelf op de homepage (vijf nieuwste) en in *Alle stukken* (per jaar).

## Consultancy en portfolio

Het consultancy-gedeelte staat op `/consultancy/`: een korte introductie, de drie soorten werk, je projecten (zoals de Yakiniku-casus) en een contactblok. Introductie, soorten werk, aanbod en contact-e-mail staan in `src/_data/consultancy.js`; het contactblok staat ook onder elk project. Elk project is een Markdown-bestand in `src/consultancy/`:

```markdown
---
title: Titel van het project
opdrachtgever: Naam van de opdrachtgever
periode: 2025–2026
rol: Adviseur
diensten:
  - Strategie
  - Onderzoek
samenvatting: Eén zin over de vraag en wat je opleverde.
date: 2026-03-01
---

## De vraag
…
```

`date` bepaalt de volgorde (nieuwste bovenaan).

**Concepten.** Zet `concept: true` bovenaan een stuk of project. Dan zie je het wel tijdens `npm start` (met het label *Concept*), maar komt het niet op de echte site. Het consultancy-gedeelte staat aan (`klaar: true` in `src/_data/consultancy.js`); met `false` haal je het, inclusief de link in de kop, weer van alduslab.eu. De vaste producten met prijs (agentscan, regelcheck, …) staan onder `aanbod` in hetzelfde bestand. De kop *Projecten* verschijnt pas als er een project zonder `concept: true` is.

## Winkel

De winkel staat op `/winkel/`: downloads en sessies rond werken met Claude. Introductie, bestel-e-mail en de disclaimer staan in `src/_data/winkel.js`; elk product is een Markdown-bestand in `src/winkel/`:

```markdown
---
title: Naam van het product
samenvatting: Eén zin over wat het is en voor wie.
prijs: "€ 29"
soort: Download
levering: Direct, als zip
voor: Voor wie het is
volgorde: 1
betaallink: "https://…"
---
```

`volgorde` bepaalt de volgorde op de overzichtspagina. De knop *Bestellen* gaat naar de `betaallink` (bijvoorbeeld een betaallink van Mollie, Stripe of Gumroad; die regelen ook btw en de download). Zonder betaallink wordt het een knop om per mail te bestellen, als `email` in `src/_data/winkel.js` staat. De winkel staat aan (`klaar: true` in `src/_data/winkel.js`); een los product verberg je met `concept: true`, zoals nu het instructiepakket.

## Portfolio

`/portfolio/` (en `/en/portfolio/`) toont de sites en apps die ik heb gebouwd, in twee groepen: *Op het web* en *Eigen gereedschap*. Alles staat in `src/_data/portfolio.js`: per site de naam, eventueel een `url` (zonder url geen link, zoals bij apps achter een inlog), de techniek, en per taal de soort, een korte tekst en eventueel een `status`-label (*Demo*, *Nog niet online*). De volgorde in het bestand is de volgorde op de pagina. Onderaan staat het contactblok van de consultancy.

## Over, colofon, privacy en voorwaarden

- `/over/` (`/en/about/`): wie Aldus Lab schrijft, met een link naar pieter.regoort.me. Tekst in `src/over.md` en `src/en/over.md`.
- `/colofon/`, `/privacy/` en `/voorwaarden/` (Engels: `/en/colophon/`, `/en/privacy/`, `/en/terms/`) halen naam, e-mail, KvK, btw en adres uit `src/_data/juridisch.js`. Lege velden verschijnen niet. **Vul KvK, btw en adres in zodra je verkoopt.**
- De voorwaarden zijn een concept: alleen zichtbaar bij `npm start`, tot `voorwaardenKlaar: true` in `src/_data/juridisch.js`.
- De privacyverklaring noemt veertien dagen serverlogs (de nginx op de server). De container houdt zelf geen logboek bij (`access_log off` in `docker/nginx.conf`). Het blok over de nieuwsbrief verschijnt vanzelf zodra de lijst-UUID is ingevuld.
- Alle links staan in de voet van elke pagina.

## Feed, sitemap en delen

- **RSS:** `/feed.xml` en `/en/feed.xml` (Atom), met de twintig nieuwste stukken in volledige tekst.
- **Zoekmachines:** `/sitemap.xml` en `/robots.txt` worden bij het bouwen gemaakt.
- **Delen:** elke pagina heeft Open Graph-tags. De deelafbeelding is `src/og.png` (1200×630).

## Beveiliging

`docker/nginx.conf` stuurt HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy` en een strikte Content-Security-Policy mee.

- **Geen inline scripts of stijlen.** JavaScript staat in `src/js/`; een test controleert dat er geen inline scripts zijn.
- **`add_header` niet in een `location`.** Zet je daar toch een `add_header`, dan vervallen de headers van de server; gebruik `expires` voor caching.
- **Formulieren naar een ander domein:** voeg dat domein toe aan `form-action` in de CSP.

## Engelse versie

De hele site bestaat ook in het Engels, onder `/en/`: homepage, stukken (`/en/articles/`), zoeken (`/en/search/`), consultancy (`/en/consulting/`), portfolio (`/en/portfolio/`), winkel (`/en/shop/`) en nieuwsbrief (`/en/newsletter/`). Rechtsboven in elke pagina staat een link naar dezelfde pagina in de andere taal; bestaat die nog niet, dan gaat de link naar de homepage.

- **Een stuk vertalen.** Zet de vertaling in `src/en/stukken/` met **dezelfde bestandsnaam** als het Nederlandse stuk; zo weet de site welke twee bij elkaar horen. Het Engelse adres kies je met `slug`:

  ```markdown
  ---
  title: In praise of white space
  slug: in-praise-of-white-space
  samenvatting: Why a page that says nothing sometimes says the most.
  date: 2026-08-02
  ---
  ```

  Projecten en producten gaan net zo, in `src/en/consultancy/` en `src/en/winkel/`. Een stuk zonder vertaling staat gewoon alleen op de Nederlandse site.
- **Vaste teksten** (menu, knoppen, kopjes) en de adressen van de vaste pagina's staan per taal in `src/_data/teksten.js`.
- **Teksten in de gegevensbestanden** (`site.js`, `consultancy.js`, `nieuwsbrief.js`, `winkel.js`) hebben hun Engelse versie onder `en`. Wat daar niet staat, zoals e-mailadres of `klaar`, geldt voor beide talen.
- **Nieuwsbrief.** Engelse lezers melden zich aan voor dezelfde lijst; de pagina zegt dat de nieuwsbrief in het Nederlands is. Een aparte Engelse lijst: zet `lijst` onder `en` in `src/_data/nieuwsbrief.js`.
- **Zoeken** maakt vanzelf een aparte index per taal.

## Indeling

```
src/
  _data/site.js           titel, ondertitel, domein
  _includes/layouts/      base.njk (elke pagina), artikel.njk (een stuk), en de opbouw
                          van homepage, overzicht, consultancy en winkel (voor beide talen)
  _data/teksten.js        vaste teksten en adressen, per taal
  css/style.css           alle typografie en kleuren
  stukken/*.md            de artikelen
  en/                     de Engelse versie, met dezelfde indeling (en.11tydata.js zet de taal)
  consultancy/*.md        de projecten
  winkel/*.md             de producten in de winkel
  _data/consultancy.js    introductie, soorten werk, contact, aan/uit
  _data/winkel.js         introductie winkel, bestel-e-mail, disclaimer, aan/uit
  _data/portfolio.js      de sites en apps op /portfolio/
  _data/nieuwsbrief.js    adres van Listmonk, lijst-UUID, tekst bij het formulier
  _includes/partials/     aanmeldformulier, contactblok
  index.njk               homepage
  over.md, colofon.md, privacy.md, voorwaarden.md   vaste pagina's (en in src/en/)
  feed.njk, sitemap.njk, robots.njk                RSS, sitemap en robots.txt
  js/zoeken.js            zoekbalk (Pagefind)
  _data/juridisch.js      naam, KvK, btw, adres voor colofon, privacy en voorwaarden
  stukken.njk             overzicht van alle stukken
  zoeken.njk              zoekpagina (Pagefind)
  nieuwsbrief.njk         pagina om je aan te melden
docs/domein.md            domein en DNS
docs/online-zetten.md     stappenplan, beheer en automatisch online zetten
docs/nieuwsbrief.md       Listmonk: installeren, Substack-overstap, beheer
docs/radar.md             de wekelijkse regelgevingsradar
Dockerfile, docker/       de container die de site bouwt en serveert
deploy/update.sh          nieuwe versie live zetten (op de server)
.github/workflows/        tests bij elke push en pull request
test/                     basistests op de gebouwde site (npm test)
listmonk/                 Docker-opzet voor Listmonk
radar/                    regelgevingsradar (Miniflux → Claude → overzicht)
scripts/                  hulpscripts, zoals de Substack-import
eleventy.config.js        Eleventy-instellingen
lib/in-taal.js            kiest de Engelse of Nederlandse teksten uit de gegevensbestanden
```

## Huisstijl

Afgeleid van het beeldmerk (zie `docs/merk/`).

- **Beeldmerk:** `src/merk/aldus-beeldmerk.svg` (wit rondje, blauwe letters) en `aldus-beeldmerk-rand.svg` (met de grijze rand, voor op wit). Ook favicon en app-icoon.
- **Kleur:** Aldus-blauw `#0d3793` op wit. Tekst `#161a26`, gedempt `#555c70`, lijnen `#e5e5e5`. Donkere modus volgt de systeeminstelling.
- **Letters:** Helvetica (vet) voor merknaam, koppen en interface, net als het logo. Source Serif 4 voor lopende tekst, zelf gehost vanuit een npm-pakket. Helvetica is een licentieletter en wordt niet meegeleverd: Apple-apparaten tonen de echte Helvetica, Windows en Android vallen terug op Arial.
- **Maat:** ca. 65 tekens per regel, tekst 18–21 px, regelafstand 1,6. Verticale afstanden zijn veelvouden van één regel (`--ruimte`).

Alles staat als variabelen bovenaan `src/css/style.css`.
