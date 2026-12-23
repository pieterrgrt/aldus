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

Prijzen in de winkel zijn [inclusief btw / zonder btw, omdat de kleineondernemersregeling geldt]. Prijzen bij consultancy zijn exclusief btw, en gelden voor zakelijke opdrachtgevers. Je vraagt een product per mail aan en krijgt dan een aanbod met de totaalprijs. De overeenkomst ontstaat als je daar per mail mee akkoord gaat; daarna krijg je een bevestiging met een betaalverzoek. Een download ontvang je na betaling, een sessie plannen we samen in. Betalen kan binnen [14] dagen.

## 3. Herroepingsrecht (voor consumenten)

Koop je als consument, dan heb je veertien dagen bedenktijd. Herroepen kan met een mail naar [{{ juridisch.email }}](mailto:{{ juridisch.email }}); een reden is niet nodig. Bij het aanbod krijg je de volledige herroepingsinformatie en een formulier dat je mag gebruiken. Na herroeping krijg je het betaalde bedrag binnen veertien dagen terug.

- **Downloads.** Wil je de download binnen de bedenktijd, dan stem je daar uitdrukkelijk mee in en bevestig je dat je weet dat je herroepingsrecht vervalt zodra de levering begint. Ik stuur je eerst een bevestiging van de overeenkomst met die verklaring, en dan de download. Vanaf dat moment kun je niet meer herroepen (§ 356 Abs. 6 Nr. 2 BGB).
- **Sessies.** Wil je een sessie binnen de bedenktijd, dan stem je daar vooraf uitdrukkelijk mee in en bevestig je dat je weet dat je herroepingsrecht vervalt zodra de sessie volledig is gegeven (§ 356 Abs. 5 Nr. 2 BGB). Herroep je vóór de sessie, dan betaal je niets.

## 4. Consultancy

Voor een opdracht krijg je eerst een voorstel met wat ik doe, wanneer en voor welke prijs. Wat in het voorstel staat, geldt boven deze voorwaarden. Een regelcheck beschrijft de stand van de regels op de datum die erin staat; het is geen advies van een advocaat. Wat je me vertelt, houd ik vertrouwelijk.

## 5. Gebruik van downloads

Je mag een download gebruiken en aanpassen voor jezelf of binnen je eigen organisatie. Doorverkopen of openbaar verspreiden mag niet. Voor de producten heb je een eigen Claude-account of API-sleutel nodig; de kosten daarvan zijn voor jou.

## 6. Aansprakelijkheid

Ben je consument, dan gelden de wettelijke regels, zonder beperking. Koop je voor je werk of bedrijf, dan is mijn aansprakelijkheid beperkt tot het bedrag dat je voor het product of de opdracht hebt betaald. Die beperking geldt niet bij opzet of grove nalatigheid, bij schade aan leven, lichaam of gezondheid, en waar de wet geen beperking toelaat.

## 7. Klachten en recht

Klachten kun je mailen; ik antwoord binnen [twee werkdagen] en zoek met je naar een oplossing. Op deze voorwaarden is Duits recht van toepassing. Ben je consument en woon je in een ander land, dan houd je de bescherming van de dwingende regels van dat land.

<p class="meta">Bijgewerkt op {{ juridisch.bijgewerkt | datum(taal) }}.</p>
