---
layout: layouts/pagina.njk
title: Impressum
permalink: /impressum/
---

<div lang="de">
<h2>Angaben gemäß § 5 DDG</h2>
<p>Pieter Regoort (Aldus Lab)<br>Marchlewskistraße 63<br>10243 Berlin<br>Deutschland</p>
<p>Kontakt: <a href="mailto:{{ juridisch.email }}">{{ juridisch.email }}</a>, <a href="{{ t.url.contact }}">Kontaktformular</a></p>
{% if juridisch.btw %}<p>Umsatzsteuer-Identifikationsnummer (Niederlande): {{ juridisch.btw }}</p>
{% endif %}<p>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: Pieter Regoort, Anschrift wie oben.</p>
</div>

## Vertaling

De Duitse versie is bepalend.

Gegevens volgens § 5 DDG: Pieter Regoort (Aldus Lab), Marchlewskistraße 63, 10243 Berlijn, Duitsland. Contact: [{{ juridisch.email }}](mailto:{{ juridisch.email }}) of het [contactformulier]({{ t.url.contact }}).{% if juridisch.btw %} Btw-identificatienummer (Nederland): {{ juridisch.btw }}.{% endif %} Verantwoordelijk voor de inhoud (§ 18 lid 2 MStV): Pieter Regoort, adres als hierboven.
