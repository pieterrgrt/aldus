---
title: Overstappen naar een eigen AI-werkomgeving
samenvatting: Ik haal mijn werk met AI uit de app en zet het op mijn eigen server. Niet om van Claude af te komen, maar om te kunnen wisselen.
date: 2026-10-26
---

Het afgelopen jaar deed ik steeds meer van mijn werk in de Claude-app: onderzoek, concepten, planning, en de projecten voor mijn talen en mijn studie. De app onthield wie ik ben, welke projecten ik heb en hoe ik wil dat er met mij gewerkt wordt. Dat is handig. Het betekent ook dat een groot deel van mijn werkgeheugen in één app van één bedrijf zat.

Deze week zet ik die omgeving over naar mijn eigen server.

## Wat "AI-onafhankelijk" hier betekent

Eerlijk gezegd: ik blijf Claude gebruiken, via Claude Code, dat zelf een product van Anthropic is. Onafhankelijk betekent hier dus niet dat ik geen Amerikaans model meer gebruik. Het betekent dat mijn gegevens, mijn geheugen, mijn taken en mijn koppelingen niet in een app opgesloten zitten. Als ik morgen een ander model of een andere agent wil, moet ik alleen dat programma vervangen, en niets van de rest.

## De opzet

Vier uitgangspunten:

- **Eigen formaten.** Het geheugen wordt een map met gewone Markdown-bestanden in mijn Obsidian-vault: een profiel, voorkeuren, en een bestand per lopend project, onderwerp of persoon. Code staat in git. Koppelingen met agenda, herinneringen en mail lopen via MCP-servers die ik zelf draai.
- **Eigen server.** Alles draait op mijn Hetzner-server in Neurenberg, onder een aparte gebruiker, alleen bereikbaar via een eigen netwerk.
- **Telefoon eerst.** Ik moet alles vanaf mijn iPhone kunnen doen. Dat lukt met een mobiele app die met de server verbonden is.
- **De agent is vervangbaar.** Ik gebruik geen functies die alleen in één agent bestaan als het ook anders kan.

De ochtendbriefing en de weekplanning draaien nu als geplande taken op de server, met dezelfde bronnen als eerst.

## Waarom dit ook een juridische vraag is

De Data Act geeft sinds 12 september 2025 rechten bij het overstappen tussen clouddiensten, en ook software als dienst valt daaronder. Aanbieders moeten overstappen mogelijk maken en mogen er vanaf 12 januari 2027 geen kosten meer voor rekenen. De AVG geeft daarnaast een recht op overdraagbaarheid van persoonsgegevens (artikel 20).

Maar die rechten gaan over gegevens die een dienst al in een bruikbare vorm heeft. Het geheugen van een AI-assistent, de manier waarop die je projecten heeft geordend en wat hij over je voorkeuren heeft geleerd, past daar slecht in. Wat je kunt exporteren, is vaak een lijst gesprekken, niet de structuur die het bruikbaar maakte.

De les voor organisaties die nu AI-assistenten invoeren: denk vóór de invoering na over waar het geheugen komt te staan. Wie het in eigen formaten bijhoudt, kan later van aanbieder wisselen. Wie het in de app laat groeien, ontdekt pas bij het vertrek hoeveel er in zat.

## Wat het kostte

Een weekend opzetten; het bijstellen loopt nog. De server had ik al. Het meeste werk zat in het overzetten van het geheugen: alles wat de app over mij wist, per onderwerp uitschrijven en controleren of het nog klopt. Dat was meteen een goede schoonmaak.

## Bronnen

- [Verordening (EU) 2023/2854 (Data Act), hoofdstuk VI](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)
- [Verordening (EU) 2016/679 (AVG), artikel 20](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Model Context Protocol](https://modelcontextprotocol.io/)
