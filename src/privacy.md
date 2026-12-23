---
layout: layouts/pagina.njk
title: Privacy
kop: Privacyverklaring
samenvatting: Wat deze site over je bijhoudt, en waarom zo weinig.
permalink: /privacy/
---

**Kort:** geen cookies, geen trackers, geen statistieken en niets van een ander bedrijf in je browser. De server houdt twee weken een logboek bij. Mail je of vul je het contactformulier in, dan gebruik ik je adres om te antwoorden.

## Wie

{{ juridisch.naam }} ({{ juridisch.handelsnaam }}) is verantwoordelijk voor de verwerking van persoonsgegevens op deze site. Adres: Marchlewskistraße 63, 10243 Berlijn, Duitsland. Contact: [{{ juridisch.email }}](mailto:{{ juridisch.email }}). Verdere gegevens staan in het [impressum](/impressum/).

## Bezoeken

Bij elk bezoek legt de webserver vast: je IP-adres, het tijdstip, de opgevraagde pagina, de verwijzende pagina en je browser. Dat is nodig om de site veilig en bereikbaar te houden, bijvoorbeeld om misbruik en storingen op te sporen (gerechtvaardigd belang, art. 6 lid 1 onder f AVG). Die logboeken worden na veertien dagen automatisch verwijderd en worden niet voor iets anders gebruikt.

De site draait op een eigen server die ik huur bij Contabo GmbH, een Duits hostingbedrijf. Contabo verwerkt de gegevens alleen als verwerker.

Er zijn geen cookies en er is geen lokale opslag. Zoeken gebeurt in je eigen browser: je zoekterm gaat niet naar de server, je browser haalt alleen stukjes van de zoekindex op.

## Mail en bestellingen

Mail je me, of bestel je iets, dan gebruik ik je naam, je e-mailadres en wat je schrijft om je te antwoorden en de bestelling of opdracht af te handelen (uitvoering van een overeenkomst, art. 6 lid 1 onder b AVG). Facturen bewaar ik acht jaar en de mail over een bestelling of opdracht zes jaar, gerekend vanaf het eind van het kalenderjaar, omdat de Duitse belastingwet dat vraagt (art. 6 lid 1 onder c AVG, § 147 AO en § 14b UStG). Mail je voor een wachtlijst, dan gebruik ik je adres alleen om je dat ene bericht te sturen (je toestemming, art. 6 lid 1 onder a AVG); daarna verwijder ik het. Andere mail verwijder ik als die niet meer nodig is.

Wat je op het [contactformulier]({{ t.url.contact }}) invult (je e-mailadres, je naam als je die geeft en je bericht), komt per mail bij mij aan via mijn eigen mailserver. Ik gebruik het om je te antwoorden (gerechtvaardigd belang, art. 6 lid 1 onder f AVG, of onder b bij een bestelling of opdracht). De site zelf bewaart het niet. Om misbruik te beperken telt de server berichten per IP-adres in het werkgeheugen; dat adres verdwijnt daar binnen twee uur.
{% if nieuwsbrief.lijst %}
## Nieuwsbrief

Meld je je aan voor de nieuwsbrief, dan bewaar ik je e-mailadres (en je naam, als je die opgeeft) in [Listmonk]({{ nieuwsbrief.url }}), op dezelfde eigen server, om je de nieuwsbrief te sturen. Dat gebeurt op basis van je toestemming (art. 6 lid 1 onder a AVG), die je bevestigt via een mail. Afmelden kan altijd met de link onderaan elke nieuwsbrief; je adres wordt dan verwijderd.
{% endif %}
## Je rechten

Je kunt me vragen welke gegevens ik van je heb, en vragen ze te verbeteren of te verwijderen. Je kunt ook bezwaar maken tegen een verwerking. Mail daarvoor naar [{{ juridisch.email }}](mailto:{{ juridisch.email }}); ik antwoord binnen een maand. Ben je het er niet mee eens, dan kun je een klacht indienen bij de [Berliner Beauftragte für Datenschutz und Informationsfreiheit](https://www.datenschutz-berlin.de) of bij de toezichthouder in je eigen land, in Nederland de [Autoriteit Persoonsgegevens](https://www.autoriteitpersoonsgegevens.nl).

<p class="meta">Bijgewerkt op {{ juridisch.bijgewerkt | datum(taal) }}.</p>
