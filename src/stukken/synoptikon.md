---
title: "Synoptikon: rechtsvergelijking als app"
samenvatting: Voor mijn LL.M. in Berlijn bouwde ik een app die wetteksten uit verschillende landen naast elkaar zet. Wat ik leerde over open wetgevingsdata, en over wat vergelijken eigenlijk is.
date: 2026-11-09
---

Rechtsvergelijking begint met een vraag, niet met een wet. Hoe gaat eigendom over bij de verkoop van een roerende zaak? In Nederland is daarvoor levering nodig (artikel 3:84 BW). In Duitsland ook, maar los van de koopovereenkomst (§ 929 BGB). In Frankrijk gaat eigendom in beginsel al over door de overeenkomst zelf (artikel 1196 Code civil). Drie stelsels, drie antwoorden op dezelfde vraag. Rechtsvergelijkers noemen die gemeenschappelijke vraag het *tertium comparationis*.

Ik studeer dit semester Europees recht en rechtsvergelijking aan de Humboldt-Universität. Om dat soort vragen bij te houden, bouwde ik de afgelopen twee weken Synoptikon: een eigen webapp die per rechtsvraag de stelsels in kolommen naast elkaar zet.

## Wat de app doet

Per vraag staan Nederland, Duitsland, Frankrijk en de EU naast elkaar, en desgewenst meer. In elke kolom staat de originele wettekst, eventueel een vertaling, en mijn eigen analyse, duidelijk van elkaar gescheiden. Daaromheen:

- een **begrippenkaart** met getypeerde relaties: equivalent, deels overlappend, *faux ami*, of geen equivalent;
- een **stelselweergave** die laat zien waar een figuur in de systematiek van een wetboek zit;
- **zoeken** in alle talen tegelijk;
- **kaarten**: gemarkeerde voorwaarden uit een artikel worden leerkaarten die ik herhaal in mijn eigen leerapp.

## Wetteksten zijn open data, meestal

Het meeste werk zat niet in de interface maar in het ophalen van wetteksten. Bijna elk land publiceert zijn wetgeving inmiddels als open data, maar elk op zijn eigen manier. Nederland via het Basiswettenbestand, Frankrijk via de LEGI-database, de EU via EUR-Lex en de Cellar. Voor Duitsland, Oostenrijk, de Scandinavische landen, Japan, Brazilië en een reeks andere stelsels kwamen er importers bij, elk met eigen formaten: XML-schema's, Akoma Ntoso, of HTML waar niets anders is.

De Europese Open Data-richtlijn (Richtlijn (EU) 2019/1024) en identificatoren als ELI voor wetgeving en ECLI voor rechtspraak maken dit veel eenvoudiger dan tien jaar geleden. Maar de verschillen blijven groot. Waar de ene bron een artikel per lid aanbiedt met de geldigheidsdatum erbij, levert de andere één groot document per wet.

## Wat ik ervan leerde

Twee dingen.

Ten eerste dat **vergelijken een ontwerpkeuze is**. Door de originele tekst, de vertaling en de analyse visueel te scheiden, dwingt de app me om niet te doen alsof een vertaling hetzelfde is als de wet. *Treu und Glauben* (§ 242 BGB) en de Nederlandse redelijkheid en billijkheid lijken elkaars vertaling, maar ze hebben in hun stelsel niet precies dezelfde functie.

Ten tweede dat **open data en goed bruikbare data niet hetzelfde zijn**. Een wet die openbaar is maar alleen als PDF bestaat, is voor een machine nauwelijks bruikbaar. Wie wil dat AI-systemen straks correct met wetgeving omgaan, moet beginnen bij de bronnen: gestructureerd, met vaste identificatoren en met een geldigheidsdatum per versie.

## Bronnen

- [Richtlijn (EU) 2019/1024 (open data en hergebruik van overheidsinformatie)](https://eur-lex.europa.eu/eli/dir/2019/1024/oj)
- [European Legislation Identifier (ELI)](https://eur-lex.europa.eu/eli-register/about.html)
- [Basiswettenbestand, wetten.overheid.nl](https://wetten.overheid.nl/)
- [Légifrance, LEGI-database (open data)](https://www.data.gouv.fr/fr/datasets/legi-codes-lois-et-reglements-consolides/)
