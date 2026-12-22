---
layout: layouts/pagina.njk
title: Colofon
permalink: /colofon/
---

<dl class="feiten">
  <div><dt>Uitgave</dt><dd>{{ juridisch.handelsnaam }}</dd></div>
  <div><dt>Verantwoordelijk</dt><dd>{{ juridisch.naam }}</dd></div>
  <div><dt>E-mail</dt><dd><a href="mailto:{{ juridisch.email }}">{{ juridisch.email }}</a></dd></div>
  {% if juridisch.adres %}<div><dt>Adres</dt><dd>{{ juridisch.adres }}</dd></div>{% endif %}
  {% if juridisch.kvk %}<div><dt>KvK</dt><dd>{{ juridisch.kvk }}</dd></div>{% endif %}
  {% if juridisch.btw %}<div><dt>Btw</dt><dd>{{ juridisch.btw }}</dd></div>{% endif %}
</dl>

## De site

Aldus Lab is gebouwd met [Eleventy](https://www.11ty.dev/) en draait op een eigen server, in een Docker-container achter nginx. Zoeken gaat met [Pagefind](https://pagefind.app), in je eigen browser. De letters zijn [Archivo](https://github.com/Omnibus-Type/Archivo) en [Source Serif 4](https://github.com/adobe-fonts/source-serif) (allebei SIL Open Font License), vanaf deze server geladen.

Geen cookies, geen trackers, geen advertenties en niets van een CDN. Wat er wel gebeurt met je gegevens, staat in de [privacyverklaring](/privacy/).

## Rechten

Teksten en beeldmerk © {{ juridisch.bijgewerkt | jaar }} {{ juridisch.naam }}. Citeren met bronvermelding mag altijd. Wie een stuk wil overnemen, kan [mailen](mailto:{{ juridisch.email }}).

Aldus Lab is niet verbonden aan Anthropic. Claude is een merk van Anthropic.
