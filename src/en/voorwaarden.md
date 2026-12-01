---
layout: layouts/pagina.njk
title: Terms
kop: Terms and conditions
samenvatting: For orders in the shop and consulting assignments.
permalink: /en/terms/
onderdeel: voorwaarden
---

{% if eleventy.env.runMode != "build" %}<p class="meta"><span class="label">{{ t.concept }}</span> Draft: review, fill in the [brackets] and set <code>voorwaardenKlaar: true</code> in <code>src/_data/juridisch.js</code>. Until then this page is not on alduslab.eu.</p>{% endif %}

## 1. Who

{{ juridisch.handelsnaam }} is the trade name of {{ juridisch.naam }}. Details are in the [colophon](/en/colophon/). These terms apply to every order in the [shop](/en/shop/) and every assignment through [consulting](/en/consulting/).

## 2. Prices and payment

Prices in the shop [include VAT / are without VAT because the small business scheme applies]. Consulting prices exclude VAT and apply to business clients. You order by email; you then receive a confirmation with a payment request. You receive a download after payment; a session we schedule together. Payment is due within [14] days.

## 3. Right of withdrawal (for consumers)

If you buy as a consumer, you have fourteen days to change your mind. You can withdraw by emailing [{{ juridisch.email }}](mailto:{{ juridisch.email }}); no reason needed. You get the amount paid back within fourteen days.

- **Downloads.** You receive a download straight after payment if you expressly agree to this and acknowledge that you thereby lose your right of withdrawal. After that you can no longer withdraw.
- **Sessions.** If a session takes place within the withdrawal period at your request, your right of withdrawal ends once the session has been given. If you withdraw before that, you pay nothing.

## 4. Consulting

For an assignment you first receive a proposal setting out what I will do, when and for what price. What the proposal says takes precedence over these terms. A rules check describes the state of the rules on the date it states; it is not advice from an admitted lawyer. What you tell me, I keep confidential.

## 5. Use of downloads

You may use and adapt a download for yourself or within your own organisation. Reselling or publishing it is not allowed. The products require your own Claude account or API key; their costs are yours.

## 6. Liability

I do my work with care. If something goes wrong nonetheless, my liability is limited to the amount you paid for the product or assignment, except in case of intent or gross negligence. For consumers, statutory protection prevails.

## 7. Complaints and law

You can email complaints; I reply within [two working days] and will look for a solution with you. These terms are governed by Dutch law. If you are a consumer in another EU country, you keep the protection of the law of your own country.

<p class="meta">Last updated {{ juridisch.bijgewerkt | datum(taal) }}.</p>
