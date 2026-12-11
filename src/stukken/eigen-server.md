---
title: Van Substack naar een eigen server
samenvatting: Aldus verhuist naar een eigen site. Waarom een publicatie over digitale soevereiniteit niet op andermans platform hoort, en wat zo'n verhuizing in de praktijk vraagt.
date: 2026-09-28
---

Aldus begon op Substack, en dat was een goede keuze om te beginnen. Je hebt in een middag een publicatie met een nieuwsbrief, een archief en een betaalmuur. Maar voor een publicatie die schrijft over afhankelijkheid van platforms, wringt het. Vanaf deze week bouw ik daarom aan een eigen site, op een eigen server in Neurenberg.

## Wat er op een platform niet van jou is

Op Substack is de tekst van jou, maar de rest niet. De vormgeving, de adressen van de stukken, de manier waarop lezers zich aanmelden, de statistieken: dat bepaalt het platform. Je kunt je stukken en je abonneelijst exporteren, en dat is netjes. Maar wie ooit wil vertrekken, verliest de adressen waaronder zijn stukken gelinkt zijn, en daarmee een deel van zijn vindbaarheid.

Er is ook een juridische kant. Een site die lettertypen of scripts van derden laadt, stuurt het IP-adres van elke bezoeker naar die derde. Het Landgericht München oordeelde in januari 2022 dat een website die Google Fonts dynamisch inlaadde, daarmee de AVG schond, en kende de bezoeker een schadevergoeding toe. Voor een site die over gegevensbescherming schrijft, is dat geen detail.

## Hoe de nieuwe site werkt

De opzet is bewust eenvoudig.

- **Elk stuk is een tekstbestand.** Markdown, in een git-repository. Eleventy maakt er HTML-pagina's van. Geen database, geen beheeromgeving.
- **Alles komt van de eigen server.** Lettertypen worden meegeleverd, niet bij een CDN opgehaald. Er zijn geen trackers en geen scripts van derden.
- **Docker en nginx.** De site draait in een container op een eigen poort; nginx stuurt het domein erheen en regelt HTTPS. Dezelfde server draait al mijn Nextcloud en Vaultwarden.

De kosten zijn klein: de server kost een paar euro per maand en de software is open source. De prijs zit in de tijd, en in het feit dat ik zelf verantwoordelijk ben als er iets misgaat.

## De volgorde

Ik werk in vier fasen, en ga pas naar de volgende als de vorige staat:

1. **Fundament**: een site met een homepage, een artikelpagina en een overzicht.
2. **Archief**: de stukken van Substack overzetten, met een script dat de export omzet naar Markdown.
3. **Nieuwsbrief**: een eigen nieuwsbriefserver, zodat de abonneelijst ook op de eigen server staat. Substack blijft aan tot de eerste nieuwsbrief via de eigen server goed is aangekomen.
4. **Eigen gereedschap**: kleine hulpmiddelen voor lezers, zoals een overzicht van wat er in de Europese regelgeving aankomt.

## Waarom dit meer is dan een hobby

Voor mij is dit ook een proef. Met Aldus Lab wil ik organisaties adviseren over hoe ze minder afhankelijk worden van een paar grote aanbieders. Dan moet ik zelf weten wat dat kost: welke stappen een avond duren en welke een week, waar het misgaat en wat je daarvoor terugkrijgt. Deze site is het eerste stuk van dat antwoord.

## Bronnen

- [LG München I, 20 januari 2022, 3 O 17493/20 (Google Fonts)](https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2022-N-612)
- [Eleventy](https://www.11ty.dev/)
- [Substack, helpcentrum (export van posts en abonnees)](https://support.substack.com/)
