---
title: From Substack to a server of my own
slug: own-server
samenvatting: Aldus is moving to its own site. Why a publication about digital sovereignty does not belong on someone else's platform, and what such a move takes in practice.
date: 2026-09-28
---

Aldus started on Substack, and that was a good choice for a start. In an afternoon you have a publication with a newsletter, an archive and a paywall. But for a publication that writes about dependence on platforms, it chafes. From this week, I am therefore building a site of my own, on my own server in Nuremberg.

## What is not yours on a platform

On Substack the text is yours, but the rest is not. The design, the addresses of the pieces, how readers sign up, the statistics: the platform decides. You can export your posts and your subscriber list, and that is decent. But whoever wants to leave one day loses the addresses under which their pieces are linked, and with them part of their findability.

There is a legal side too. A site that loads fonts or scripts from third parties sends every visitor's IP address to that third party. In January 2022 the Regional Court of Munich held that a website loading Google Fonts dynamically thereby infringed the GDPR, and awarded the visitor damages. For a site that writes about data protection, that is not a detail.

## How the new site works

The setup is deliberately simple.

- **Every piece is a text file.** Markdown, in a git repository. Eleventy turns them into HTML pages. No database, no admin panel.
- **Everything comes from my own server.** Fonts are bundled, not fetched from a CDN. There are no trackers and no third-party scripts.
- **Docker and nginx.** The site runs in a container on its own port; nginx routes the domain to it and handles HTTPS. The same server already runs my Nextcloud and Vaultwarden.

The costs are small: the server is a few euros a month and the software is open source. The price is in time, and in being responsible myself when something breaks.

## The order

I work in four phases, and only move on when the previous one is done:

1. **Foundation**: a site with a homepage, an article page and an overview.
2. **Archive**: moving the pieces from Substack, with a script that converts the export to Markdown.
3. **Newsletter**: a newsletter server of my own, so the subscriber list lives on my server too. Substack stays on until the first newsletter via my own server has arrived properly.
4. **Own tools**: small tools for readers, such as an overview of what is coming in European regulation.

## Why this is more than a hobby

For me this is also a test. With Aldus Lab I want to advise organisations on how to depend less on a few large providers. Then I need to know myself what that costs: which steps take an evening and which a week, where it goes wrong and what you get in return. This site is the first part of that answer.

## Sources

- [LG München I, 20 January 2022, 3 O 17493/20 (Google Fonts)](https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2022-N-612)
- [Eleventy](https://www.11ty.dev/)
- [Substack, help centre (exporting posts and subscribers)](https://support.substack.com/)
