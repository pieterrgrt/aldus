---
title: "Wunderkammer: een eigen leerapp, met kaarten die niet los staan"
samenvatting: Ik verving Anki door een eigen app voor herhalen. Niet omdat Anki slecht is, maar omdat ik wilde zien hoe dingen samenhangen.
date: 2026-12-07
onderwerp: zelf-gebouwd
---

Jarenlang herhaalde ik met Anki: woordjes, wetsartikelen, schilders, wijnstreken. Anki werkt. Het algoritme zorgt dat je een kaart terugziet vlak voordat je hem zou vergeten. Maar elke kaart staat op zichzelf. Dat Caravaggio en Rubens tijdgenoten waren, dat een Duits woord via het Latijn familie is van een Frans woord, of dat een artikel uit het BGB een tegenhanger heeft in het Burgerlijk Wetboek: dat zie je nergens.

Sinds eind oktober herhaal ik daarom in een eigen app: Wunderkammer.

## Het idee

Een *Wunderkammer* is een rariteitenkabinet: een kast vol objecten, geordend en voorzien van labels. Dat is ook de opzet van de app. Elke kaart heeft een plek in een structuur: een hiërarchie, verbanden met andere kaarten, een tijdlijn of een kaart van de wereld. Na het antwoord zie je die context, en sommige kaarten overhoren de structuur zelf: wat hoort hier tussen, wat is hier familie van?

Het herhalen zelf laat ik over aan FSRS, een open algoritme dat inmiddels ook in Anki zit. Dat wiel hoefde ik niet opnieuw uit te vinden. Mijn oude decks en hun herhaalgeschiedenis importeerde ik, zodat ik niet opnieuw hoefde te beginnen.

## Drie domeinen

Wat begon als opvolger van mijn decks met algemene kennis, werd al snel breder.

- Calque is de taalmodule. Woorden staan er in een graaf van verwanten, leenvertalingen en valse vrienden, over mijn talen heen. Wat ik onderweg tegenkom, zet ik in een inbox, en de app maakt er kaarten van met zinnen die de vorm toetsen.
- Jura krijgt zijn kaarten uit Synoptikon, mijn rechtsvergelijkingsapp. Wat ik daar in een wetsartikel of uitspraak markeer, wordt hier een kaart, geordend per vak en per semesterweek.
- Philosophie volgt mijn filosofievakken.

## Hoe het gebouwd is

Ik bouwde de eerste versie in een paar dagen met Claude Code op mijn eigen server. Ik schreef een uitgebreide specificatie (wat de app moet doen, welke diensten hij niet mag aanraken, en dat hij vooral op de telefoon moet werken) en liet de agent de fasen achter elkaar bouwen. Daarna paste ik het zelf aan, op basis van hoe het in het dagelijks gebruik werkte.

Daaruit leerde ik vooral dat een agent goed is in bouwen wat je precies omschrijft, en dat de waarde zit in die omschrijving. Wat moet er gebeuren met mijn bestaande Anki-gegevens? Lees het live-bestand nooit rechtstreeks, maak eerst een momentopname. Welke diensten op de server blijven buiten schot? Die regels moest ik zelf bedenken.

## Waarom dit hier staat

Aldus gaat over Europese regelgeving voor AI en digitale diensten. Een leerapp lijkt daar ver vanaf te staan. Maar wie wil weten wat AI-agents in de praktijk kunnen, en waar je als opdrachtgever zelf moet blijven nadenken, leert het meest door er zelf iets mee te bouwen dat je elke dag gebruikt.

## Bronnen

- [FSRS, Free Spaced Repetition Scheduler](https://github.com/open-spaced-repetition/fsrs4anki)
- [Anki](https://apps.ankiweb.net/)
- [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview)
