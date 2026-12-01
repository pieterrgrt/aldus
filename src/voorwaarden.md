---
layout: layouts/pagina.njk
title: Voorwaarden
kop: Algemene voorwaarden
samenvatting: Voor bestellingen in de winkel en opdrachten via consultancy.
permalink: /voorwaarden/
onderdeel: voorwaarden
---

{% if eleventy.env.runMode != "build" %}<p class="meta"><span class="label">{{ t.concept }}</span> Concept: lees na, vul de [haken] in en zet <code>voorwaardenKlaar: true</code> in <code>src/_data/juridisch.js</code>. Tot dan staat deze pagina niet op alduslab.eu.</p>{% endif %}

## 1. Wie

{{ juridisch.handelsnaam }} is de handelsnaam van {{ juridisch.naam }}. De gegevens staan in het [colofon](/colofon/). Deze voorwaarden gelden voor elke bestelling in de [winkel](/winkel/) en elke opdracht via [consultancy](/consultancy/).

## 2. Prijzen en betalen

Prijzen in de winkel zijn [inclusief btw / zonder btw, omdat de kleineondernemersregeling geldt]. Prijzen bij consultancy zijn exclusief btw, en gelden voor zakelijke opdrachtgevers. Je bestelt per mail; je krijgt dan een bevestiging met een betaalverzoek. Een download ontvang je na betaling, een sessie plannen we samen in. Betalen kan binnen [14] dagen.

## 3. Herroepingsrecht (voor consumenten)

Koop je als consument, dan heb je veertien dagen bedenktijd. Herroepen kan met een mail naar [{{ juridisch.email }}](mailto:{{ juridisch.email }}); een reden is niet nodig. Je krijgt het betaalde bedrag binnen veertien dagen terug.

- **Downloads.** Je krijgt een download direct na betaling als je daar uitdrukkelijk mee instemt en verklaart dat je daarmee afziet van je herroepingsrecht. Daarna kun je niet meer herroepen (art. 6:230p onder g BW).
- **Sessies.** Vindt een sessie op jouw verzoek binnen de bedenktijd plaats, dan vervalt je herroepingsrecht zodra de sessie is gegeven. Herroep je eerder, dan betaal je niets.

## 4. Consultancy

Voor een opdracht krijg je eerst een voorstel met wat ik doe, wanneer en voor welke prijs. Wat in het voorstel staat, geldt boven deze voorwaarden. Een regelcheck beschrijft de stand van de regels op de datum die erin staat; het is geen advies van een advocaat. Wat je me vertelt, houd ik vertrouwelijk.

## 5. Gebruik van downloads

Je mag een download gebruiken en aanpassen voor jezelf of binnen je eigen organisatie. Doorverkopen of openbaar verspreiden mag niet. Voor de producten heb je een eigen Claude-account of API-sleutel nodig; de kosten daarvan zijn voor jou.

## 6. Aansprakelijkheid

Ik doe mijn werk zorgvuldig. Gaat er toch iets mis, dan is mijn aansprakelijkheid beperkt tot het bedrag dat je voor het product of de opdracht hebt betaald, behalve bij opzet of bewuste roekeloosheid. Voor consumenten gaat de wettelijke bescherming voor.

## 7. Klachten en recht

Klachten kun je mailen; ik antwoord binnen [twee werkdagen] en zoek met je naar een oplossing. Op deze voorwaarden is Nederlands recht van toepassing. Ben je consument in een ander EU-land, dan houd je de bescherming van het recht van je eigen land.

<p class="meta">Bijgewerkt op {{ juridisch.bijgewerkt | datum(taal) }}.</p>
