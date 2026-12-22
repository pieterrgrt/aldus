# Merk

## Stijl: Nu-Brutalism (sinds 22 december 2026)

Gekozen door Pieter. Naar de [omschrijving van CARI](https://cari.institute/aesthetics/nu-brutalism): schreefloze letters, hard contrast, nadruk op typografie. Beelden zijn alleen inspiratie; er is niets overgenomen.

| Onderdeel | Waarde |
|---|---|
| Aldus-blauw | `#0d3793`, volle vlakken met witte tekst (contrast 10,6:1), in licht en donker gelijk |
| Papier en inkt | `#ffffff` en `#000000`; donker: `#000000` en `#f2f2f2` |
| Geel | `#ffd800`, alleen focusrand en gemarkeerde tekst |
| Lijn op blauw | `#7f97cf`, 1 px |
| Blauw als tekst in donker | `#9db4f5` |
| Koppen, cijfers, bediening | Archivo (variabel, 700 tot 900), SIL OFL 1.1, `lib/fonts/OFL-Archivo.md` |
| Lopende tekst | Source Serif 4, SIL OFL 1.1, `lib/fonts/OFL-SourceSerif4.md` |
| Maten voor Archivo | reus 64–144 px, groot 36–80 px, kop 22–28 px, klein 15 px |
| Lijnen en hoeken | 2 px zwart tussen vlakken en rijen; geen ronde hoeken, geen schaduw, geen verloop |

- **Datum als beeld:** `23.11` groot, het jaar klein ernaast (`src/_includes/partials/datum.njk`).
- **Hardware:** de rolodex op de homepage, een lijntekening op blauw met één kaart per datum waarop een regel gaat gelden; hij opent bij de regel die het laatst is ingegaan (Pieter, 22-12-2026). Vier lijnkleuren: `#ffffff` voor de kaart vooraan, `#b9c6e8`, `#8fa5d8` en `#5f7bbf`. De ruststand staat los in `src/merk/aldus-rolodex.svg`, voor `og.png`.
- **Beweging:** één bewegend onderdeel per pagina, dat op een tik reageert. De trommel draait mee met de vinger en klikt in 0,7 seconde vast op een kaart; datum en titel wisselen in één keer. Geen tekst die zacht invalt. Bij *minder beweging* staat meteen het eindbeeld er.
- **Niet:** expres onhandige knoppen, neonkleuren, streepjescodes als versiering, abstracte AI-beelden, harde maten in de lopende tekst.

## Komma van komma's (sinds 21 december 2026)

Gekozen door Pieter na drie rondes (stekker, speling, kommaveld; zie `docs/merk/komma/`).

- **Het teken:** één grote harde komma, gevuld met 138 kleine rechtopstaande komma's. Linksboven zijn ze hard (vierkante kop, rechte staart: de komma uit het merk van 13-12), naar rechtsonder gaan ze geleidelijk over in een serifkomma (ronde kop, gebogen staart met punt).
- **Klein:** op 16–32 px vloeit het veld samen tot één massieve harde komma. De favicon en het app-icoon zijn daarom die ene komma, wit op een blauw vlak.
- **In de kop:** het teken naast het woord „aldus” (zonder aanhalingstekens). Het woord is bewust afgesneden op y = 36: de stokken van l en d vallen weg, zodat alle letters even hoog zijn. Zo hoort het (Pieter, 21-12-2026); niet „repareren”. Met de muis erop vliegen de komma's van de cursor weg door het scherm, groeien onderweg en komen terug (`src/js/komma.js`). Niet op aanraakschermen en niet bij *minder beweging*.
- **Bestanden:** `src/merk/aldus-komma.svg` (blauw), `-wit.svg`, `-profiel.svg` en `aldus-komma-profiel-1080.png` (profielfoto Substack, Instagram; wit op blauwe cirkel). Alles komt uit `docs/merk/komma/maak.py`; draai dat opnieuw na een wijziging, ook voor de kop (`src/_includes/partials/kommalogo.njk`).
- **In de voet:** hetzelfde merk als in de kop, over de volle breedte (Pieter, 22-12-2026). Het woord staat apart in `src/_includes/partials/kommawoord.njk`, ook uit `maak.py`.
- Het woordmerk „aldus” hieronder wordt op de site niet meer gebruikt; de nieuwsbrief krijgt de nieuwe kop (`docs/nieuwsbrief.md`).

## Merk van 13 december 2026

Sinds 13 december 2026 heeft Aldus een nieuw merk, gekozen door Pieter uit zes richtingen (canvas *Aldus – logorichtingen*, varianten A en F).

## Twee vormen

- **Woordmerk „aldus”** (F): het woord in kleine letters tussen Nederlandse aanhalingstekens. De tekens zijn Aldus-blauw, het woord inkt. Voor de kop van de site, de nieuwsbrief en overal waar ruimte is.
- **Beeldmerk** (A): alleen de tekens, „ links onder en ” rechts boven op een diagonaal. Het witte vlak ertussen is het citaat. Voor favicon, app-icoon en profielfoto, en overal waar het woordmerk te klein wordt.

Het idee: Aldus gaat over wat er gezegd is en wat ermee bedoeld werd. Het citaat is de bron.

## Bestanden (`src/merk/`)

| Bestand | Gebruik |
|---|---|
| `aldus-woordmerk.svg` | op wit: tekens blauw, woord `#161a26` |
| `aldus-woordmerk-blauw.svg` | in één kleur blauw (zoals in de voet) |
| `aldus-woordmerk-wit.svg` | op blauw of donker |
| `aldus-woordmerk-1200.png` | oude kop van de nieuwsbrief; blijft staan voor al verstuurde mails |
| `aldus-beeldmerk.svg` / `-wit.svg` | los teken, transparant |
| `aldus-tegel.svg` | wit teken op blauw vlak |
| `aldus-beeldmerk-512.png`, `aldus-profielfoto-1080.png` | tegel als PNG: avatar, Instagram, Substack |
| `../favicon.svg`, `../favicon-32.png`, `../apple-touch-icon.png` | de ene harde komma, wit op een blauw vierkant zonder ronde hoeken (`docs/merk/komma/maak.py`, daarna `scripts/merkbeelden.mjs`) |
| `aldus-nieuwsbriefkop-1200.png` | kop van de nieuwsbrief: het merk wit op blauw (`scripts/merkbeelden.mjs`) |

## Vorm

- De tekens zijn geometrisch: een vierkant met een rechte staart schuin naar links onder. Geen letter, dus geen lettertypelicentie.
- Het woord is omgezet in paden uit **Arimo Bold** (Apache 2.0, metrisch gelijk aan Arial), met een spatiëring van −3/72. De site zet koppen in Helvetica; Arimo ligt daar dicht genoeg bij en mag vrij worden ingebed.
- Lage tekens op de basislijn, hoge tekens met de bovenkant gelijk aan de stokken van l en d.
- Kleinste maat: beeldmerk 16 px (favicon, als tegel), woordmerk 20 px hoog.
- Niet uitrekken, niet in andere kleuren dan blauw, inkt of wit, en niet tussen andere woorden zetten.

## Vorig merk

Tot december 2026: een witte schijf met A, l en een stuk d in blauw, nagetrokken van `origineel-substack.png` (de oude Substack-profielfoto, in deze map). Staat in de git-geschiedenis.
