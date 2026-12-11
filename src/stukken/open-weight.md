---
title: Open-weight modellen en de grens van soevereiniteit
samenvatting: Europa heeft nu een open-weight model van een biljoen parameters. Dat lost de afhankelijkheid van het model op, maar niet die van de rekenkracht om het te draaien.
date: 2026-11-23
---

In oktober bracht Mistral zijn grootste model, Mistral Large 4, uit met open gewichten: een model van een biljoen parameters dat volgens het bedrijf volledig in Europa is getraind. Iedereen kan de gewichten downloaden, aanpassen en gebruiken. Voor het Europese debat over digitale soevereiniteit is dat een belangrijk moment. Voor het eerst is er een Europees model op deze schaal dat je niet bij één aanbieder hoeft af te nemen.

Toch verschuift het de afhankelijkheid eerder dan dat het haar opheft.

## Wat open gewichten oplossen

Met een gesloten model ben je volledig afhankelijk van de aanbieder. Die bepaalt de prijs, de voorwaarden en of het model morgen nog bestaat. Met open gewichten verandert dat. Je kunt het model op eigen infrastructuur draaien, je gegevens hoeven de organisatie niet te verlaten, en als de aanbieder zijn koers wijzigt, heb je het model nog.

Voor organisaties met gevoelige gegevens, zoals ziekenhuizen, advocatenkantoren en overheden, is dat een wezenlijk verschil.

## Wat ze niet oplossen

Een model van een biljoen parameters draai je niet op een laptop. Daarvoor zijn servers met meerdere geavanceerde AI-processors nodig, en die zijn duur en in Europa schaars. De meeste organisaties zullen het model dus alsnog via een clouddienst gebruiken, en dan staat de vraag weer op tafel waar die cloud staat en wie er zeggenschap over heeft.

Daarom hangen de debatten over open modellen, de AI Gigafactories en de Cloud and AI Development Act samen. Open gewichten geven je controle over het model. Rekenkracht bepaalt of je die controle kunt gebruiken.

## De juridische kant

De AI Act maakt een uitzondering voor modellen die onder een vrije en open-sourcelicentie worden uitgebracht: hun aanbieders hoeven een deel van de documentatieplichten van artikel 53 niet na te komen. Die uitzondering geldt niet voor modellen met een systeemrisico, en een model wordt vermoed een systeemrisico te hebben bij een trainingsomvang van meer dan 10^25 rekenoperaties (artikel 51, lid 2). Modellen van deze omvang komen daar snel boven.

Daarnaast is niet elke open-weight-licentie een open-sourcelicentie. De licentie van Mistral Large 4 is een aangepaste MIT-licentie: bedrijven die het model als betaalde dienst willen aanbieden, hebben een aparte commerciële licentie nodig. De AI Act sluit modellen die tegen betaling worden aangeboden uit van de uitzondering (overweging 103). Of zo'n licentie onder de uitzondering valt, is een vraag die het AI Office nog moet beantwoorden. Het Zwitserse Apertus, dat in september 2025 onder Apache 2.0 verscheen, laat zien dat het ook zonder voorbehoud kan.

## Waar het naartoe moet

Mijn stelling: soevereiniteit stopt bij de chip, maar dat is geen reden om bij het model te stoppen. Open Europese modellen zijn de voorwaarde om rekenkracht zinvol te kunnen inzetten. Wat ontbreekt, is de laag ertussen: betaalbare, Europese infrastructuur waarop een gewone organisatie zo'n model kan draaien zonder het aan een hyperscaler terug te geven. Daar zou het publieke geld voor de gigafabrieken zich ook op moeten richten.

## Bronnen

- [Mistral AI, Mistral Large 4 is now open weight](https://mistral.ai/news/mistral-large-4-oss/)
- [Verordening (EU) 2024/1689 (AI Act), artikelen 51 en 53 en overweging 103](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- [Apertus (Swiss AI Initiative)](https://www.swiss-ai.org/apertus)
