---
layout: layouts/pagina.njk
title: Colophon
permalink: /en/colophon/
---

<dl class="feiten">
  <div><dt>Publication</dt><dd>{{ juridisch.handelsnaam }}</dd></div>
  <div><dt>Responsible</dt><dd>{{ juridisch.naam }}</dd></div>
  <div><dt>Email</dt><dd><a href="mailto:{{ juridisch.email }}">{{ juridisch.email }}</a></dd></div>
  {% if juridisch.adres %}<div><dt>Address</dt><dd>{{ juridisch.adres }}</dd></div>{% endif %}
  {% if juridisch.kvk %}<div><dt>Chamber of Commerce</dt><dd>{{ juridisch.kvk }}</dd></div>{% endif %}
  {% if juridisch.btw %}<div><dt>VAT</dt><dd>{{ juridisch.btw }}</dd></div>{% endif %}
</dl>

## The site

Aldus Lab is built with [Eleventy](https://www.11ty.dev/) and runs on its own server, in a Docker container behind nginx. Search uses [Pagefind](https://pagefind.app) and runs in your own browser. The typeface is [Source Serif 4](https://github.com/adobe-fonts/source-serif) (SIL Open Font License), loaded from this server.

No cookies, no trackers, no ads and nothing from a CDN. What does happen to your data is in the [privacy statement](/en/privacy/).

## Rights

Texts and logo © {{ juridisch.bijgewerkt | jaar }} {{ juridisch.naam }}. Quoting with attribution is always fine. If you would like to republish a piece, [send an email](mailto:{{ juridisch.email }}).

Aldus Lab is not affiliated with Anthropic. Claude is a trademark of Anthropic.
