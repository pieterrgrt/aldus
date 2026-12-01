---
layout: layouts/pagina.njk
title: Privacy
kop: Privacy statement
samenvatting: What this site keeps about you, and why it is so little.
permalink: /en/privacy/
---

**In short:** no cookies, no trackers, no analytics and nothing from another company in your browser. The server keeps a log for two weeks. If you email me, I use your address to reply.

## Who

{{ juridisch.naam }} ({{ juridisch.handelsnaam }}) is the controller for personal data on this site. Contact: [{{ juridisch.email }}](mailto:{{ juridisch.email }}). Further details are in the [colophon](/en/colophon/).

## Visits

For every visit the web server records your IP address, the time, the page requested, the referring page and your browser. This is needed to keep the site secure and available, for example to detect abuse and outages (legitimate interest, Art. 6(1)(f) GDPR). These logs are deleted automatically after fourteen days and are not used for anything else.

The site runs on a server I rent from Contabo GmbH, a German hosting company. Contabo processes the data only as a processor.

There are no cookies and no local storage. Search runs in your own browser: your query is not sent to the server; your browser only fetches parts of the search index.

## Email and orders

If you email me, or order something, I use your name, your email address and what you write to reply to you and to handle the order or assignment (performance of a contract, Art. 6(1)(b) GDPR). Invoices and related records are kept for seven years, as tax law requires. Other email is deleted once it is no longer needed.
{% if nieuwsbrief.lijst %}
## Newsletter

If you subscribe to the newsletter, I keep your email address (and your name, if you give it) in [Listmonk]({{ nieuwsbrief.url }}), on the same server, to send you the newsletter. This is based on your consent (Art. 6(1)(a) GDPR), which you confirm by email. You can unsubscribe at any time with the link at the bottom of every issue; your address is then deleted.
{% endif %}
## Your rights

You can ask me which data I hold about you, and ask me to correct or delete it. You can also object to processing. Email [{{ juridisch.email }}](mailto:{{ juridisch.email }}); I reply within a month. If you disagree with how I handle it, you can complain to the data protection authority in your country.

<p class="meta">Last updated {{ juridisch.bijgewerkt | datum(taal) }}.</p>
