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
onderwerp: ai-regels
---

Hier begint de tekst. Gewone Markdown: *cursief*, **vet**, koppen met `##`,
citaten met `>`, en voetnoten.[^1]

[^1]: Zo werkt een voetnoot.
```

De bestandsnaam wordt het adres: `mijn-stuk.md` → `/stukken/mijn-stuk/`.
Het stuk verschijnt vanzelf op de homepage (de vier nieuwste) en in *Alle stukken* (per jaar).

Twee velden in de kop van het bestand:

- `onderwerp:` (verplicht): een slug uit `src/_data/onderwerpen.js`. Bepaalt het filter en welke twee stukken onder *Verwant* staan.
- `opdracht:` (mag weg): de titel van een opdracht uit `src/_data/consultancy.js`. Die staat dan onder het stuk.

## Wat geldt wanneer

De rolodex op de homepage en de lijst op `/wat-geldt-wanneer/` komen uit `src/_data/termijnen.js`: per datum een titel, wet en artikel, bron en het stuk dat erover gaat. Verandert een datum of komt er een regel bij, pas dan dat bestand aan en houd de datums tegen de wettekst; zet daarna `nagekeken` op die dag.

## Consultancy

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

**Concepten.** Zet `concept: true` bovenaan een stuk of project. Dan zie je het wel tijdens `npm start` (met het label *Concept*), maar komt het niet op de echte site. Het consultancy-gedeelte staat aan (`klaar: true` in `src/_data/consultancy.js`); met `false` haal je het, inclusief de link in de kop, weer van alduslab.eu. De vaste soorten opdrachten (agentscan, regelcheck, …) staan onder `aanbod` in hetzelfde bestand. Sinds 12-12-2026 staan er op de site geen prijzen, ook niet in de winkel: Pieter spreekt ze per opdracht of bestelling af. `prijs` mag nog in een product of aanbod staan; leeg laten en het verschijnt nergens. De kop *Projecten* verschijnt pas als er een project zonder `concept: true` is.

## Winkel

De winkel staat op `/winkel/`: downloads en sessies rond werken met Claude. Introductie, bestel-e-mail en de disclaimer staan in `src/_data/winkel.js`; elk product is een Markdown-bestand in `src/winkel/`:

```markdown
---
title: Naam van het product
samenvatting: Eén zin over wat het is en voor wie.
soort: Download
levering: Per mail, als zip, na betaling
voor: Voor wie het is
volgorde: 1
betaallink: "https://…"
---
```

`volgorde` bepaalt de volgorde op de overzichtspagina. Een product dat er nog niet is, krijgt `wachtlijst`: een adres (zoals `https://synoptikon.regoort.me/wachtlijst`) of `true`, dan wordt de knop een mail met onderwerp *Wachtlijst*. De knop *Bestellen* gaat naar de `betaallink` (bijvoorbeeld een betaallink van Mollie, Stripe of Gumroad; die regelen ook btw en de download). Zonder betaallink wordt het een knop om per mail een aanbod te vragen, als `email` in `src/_data/winkel.js` staat. Vul geen `betaallink` in voordat de laatste knop bij de betaaldienst „bestellen en betalen” of iets gelijkwaardigs zegt, de verplichte gegevens er direct boven staan en er een herroepingsknop is (§§ 312j en 356a BGB). De winkel verkoopt ook aan consumenten: `klanten`, `bestelwijze` en `herroeping` in hetzelfde bestand staan op elke productpagina die te koop is; vul `betalen` en `leveren` in vóór de eerste verkoop aan een consument. De winkel staat aan (`klaar: true` in `src/_data/winkel.js`); een los product verberg je met `concept: true`, zoals nu het instructiepakket.

## Portfolio

Het portfolio (sites en apps) staat sinds 11-12-2026 op pieter.regoort.me, onder *hulp met agents* (`~/repos/portfolio/projecten.py`). `/portfolio/` (en het oude `/en/portfolio/`) sturen daar met een 301 naartoe (`docker/nginx.conf`).

## Over, colofon, privacy en voorwaarden

- `/over/`: wie Aldus Lab schrijft, met een link naar pieter.regoort.me. Tekst in `src/over.md`.
- `/colofon/`, `/privacy/` en `/voorwaarden/` halen naam, e-mail, KvK, btw en adres uit `src/_data/juridisch.js`. Lege velden verschijnen niet. **Vul KvK, btw en adres in zodra je verkoopt.**
- De voorwaarden zijn een concept: alleen zichtbaar bij `npm start`, tot `voorwaardenKlaar: true` in `src/_data/juridisch.js`.
- De privacyverklaring noemt veertien dagen serverlogs (de nginx op de server). De container houdt zelf geen logboek bij (`access_log off` in `docker/nginx.conf`). Het blok over de nieuwsbrief verschijnt vanzelf zodra de lijst-UUID is ingevuld.
- Alle links staan in de voet van elke pagina.

## Feed, sitemap en delen

- **RSS:** `/feed.xml` (Atom), met de twintig nieuwste stukken in volledige tekst.
- **Zoekmachines:** `/sitemap.xml` en `/robots.txt` worden bij het bouwen gemaakt.
- **Delen:** elke pagina heeft Open Graph-tags. De deelafbeeldingen (1200×630) maakt `lib/deelbeeld.js` bij het bouwen: per stuk een met titel en datum, en `og.png` voor de andere pagina's.

## Beveiliging

`docker/nginx.conf` stuurt HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy` en een strikte Content-Security-Policy mee.

- **Geen inline scripts of stijlen.** JavaScript staat in `src/js/`; een test controleert dat er geen inline scripts zijn.
- **`add_header` niet in een `location`.** Zet je daar toch een `add_header`, dan vervallen de headers van de server; gebruik `expires` voor caching.
- **Formulieren naar een ander domein:** voeg dat domein toe aan `form-action` in de CSP.

## Eén taal

Sinds 12-12-2026 is de site alleen Nederlands. De Engelse versie onder `/en/` is weg; de oude Engelse adressen sturen met een 301 door naar dezelfde pagina in het Nederlands, of anders naar de homepage (`docker/nginx.conf`, blok `location ^~ /en/`). Een stuk staat er in één taal en wordt niet meer vertaald. De code kan nog meer talen aan (`teksten.js` per taal, `lib/in-taal.js`, collecties per taal in `eleventy.config.js`), maar er staat er één in.

## Indeling

```
src/
  _data/site.js           titel, ondertitel, domein
  _includes/layouts/      base.njk (elke pagina), artikel.njk (een stuk), en de opbouw
                          van homepage, overzicht, consultancy en winkel
  _data/teksten.js        vaste teksten (menu, knoppen) en adressen
  css/style.css           alle typografie en kleuren
  stukken/*.md            de artikelen
  consultancy/*.md        de projecten
  winkel/*.md             de producten in de winkel
  _data/termijnen.js      wat geldt wanneer: de kaarten van de rolodex
  _data/onderwerpen.js    de onderwerpen van de stukken
  _data/consultancy.js    introductie, soorten werk, contact, aan/uit
  _data/winkel.js         introductie winkel, bestel-e-mail, disclaimer, aan/uit
  _data/nieuwsbrief.js    adres van Listmonk, lijst-UUID, tekst bij het formulier
  _includes/partials/     aanmeldformulier, contactblok
  index.njk               homepage
  over.md, colofon.md, privacy.md, voorwaarden.md   vaste pagina's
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
contact/                  de kleine dienst die berichten van /contact/ mailt (instellingen: .env.example)
deploy/update.sh          nieuwe versie live zetten (op de server)
.github/workflows/        tests bij elke push en pull request
test/                     basistests op de gebouwde site (npm test)
listmonk/                 Docker-opzet voor Listmonk
radar/                    regelgevingsradar (Miniflux → Claude → overzicht)
scripts/                  hulpscripts, zoals de Substack-import
eleventy.config.js        Eleventy-instellingen
lib/in-taal.js            kiest teksten per taal uit de gegevensbestanden (nu alleen nl)
```

## Huisstijl

Stijl sinds 22 december 2026: Nu-Brutalism. Uitgewerkt in `docs/merk/README.md`.

- **Merk:** de komma van komma's met het woord „aldus”, wit op blauw, in kop en voet (`src/_includes/partials/kommalogo.njk`, gemaakt door `docs/merk/komma/maak.py`).
- **Kleur:** volle vlakken in Aldus-blauw `#0d3793`, wit en zwart. Geel `#ffd800` alleen voor de focusrand en gemarkeerde tekst. De donkere modus volgt de systeeminstelling: het blauw blijft, het papier wordt zwart.
- **Letters:** Archivo (koppen, cijfers, bediening) en Source Serif 4 (lopende tekst), allebei SIL Open Font License en zelf gehost vanuit een npm-pakket. Licenties in `lib/fonts/`.
- **Maat:** vier vaste maten voor Archivo (`--reus`, `--groot`, `--kop`, `--klein`); lopende tekst ca. 65 tekens per regel, 17–20 px, regelafstand 1,6. Lijnen 2 px, geen ronde hoeken, geen schaduw.
- **Rolodex:** de homepage opent met een rolodex, één kaart per datum waarop een regel gaat gelden (`src/js/molen.js`, tekening in `src/js/rolodex.js`). De tekenengine is [Hairline](https://github.com/lucasmarkes/hairline) (MIT, `src/js/hairline.js`, ongewijzigd).

Alles staat als variabelen bovenaan `src/css/style.css`.
