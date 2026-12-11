---
title: "Synoptikon: comparative law as an app"
slug: synoptikon
samenvatting: For my LL.M. in Berlin I built an app that puts statutes from different countries side by side. What I learned about open legislative data, and about what comparing actually is.
date: 2026-11-09
---

Comparative law starts with a question, not with a statute. How does ownership pass when a movable is sold? In the Netherlands delivery is required (Article 3:84 BW). In Germany too, but separately from the contract of sale (§ 929 BGB). In France ownership in principle already passes with the contract itself (Article 1196 Code civil). Three systems, three answers to the same question. Comparatists call that shared question the *tertium comparationis*.

This semester I am studying European law and comparative law at the Humboldt-Universität. To keep track of questions like these, I spent the past two weeks building Synoptikon: a web app of my own that sets the legal systems side by side in columns, per legal question.

## What the app does

For each question, the Netherlands, Germany, France and the EU sit side by side, and more if I want. Each column holds the original statutory text, a translation if needed, and my own analysis, clearly kept apart. Around that:

- a **concept map** with typed relations: equivalent, partly overlapping, *faux ami*, or no equivalent;
- a **system view** showing where a legal figure sits in the structure of a code;
- **search** across all languages at once;
- **cards**: marked conditions from an article become flashcards that I review in my own learning app.

## Statutes are open data, mostly

Most of the work was not in the interface but in fetching statutory texts. Almost every country now publishes its legislation as open data, but each in its own way. The Netherlands through the Basiswettenbestand, France through the LEGI database, the EU through EUR-Lex and the Cellar. For Germany, Austria, the Nordic countries, Japan, Brazil and a range of other systems, importers were added, each with its own formats: XML schemas, Akoma Ntoso, or HTML where nothing else exists.

The European Open Data Directive (Directive (EU) 2019/1024) and identifiers such as ELI for legislation and ECLI for case law make this much easier than ten years ago. But the differences remain large. Where one source offers an article per paragraph with its date of validity, another delivers one large document per statute.

## What I learned

Two things.

First, that **comparing is a design choice**. By visually separating the original text, the translation and the analysis, the app forces me not to pretend a translation is the same as the law. *Treu und Glauben* (§ 242 BGB) and the Dutch *redelijkheid en billijkheid* look like translations of each other, but they do not play exactly the same role in their systems.

Second, that **open data and usable data are not the same**. A statute that is public but only exists as a PDF is barely usable for a machine. Whoever wants AI systems to handle legislation correctly must start with the sources: structured, with stable identifiers and a date of validity per version.

## Sources

- [Directive (EU) 2019/1024 (open data and re-use of public sector information)](https://eur-lex.europa.eu/eli/dir/2019/1024/oj)
- [European Legislation Identifier (ELI)](https://eur-lex.europa.eu/eli-register/about.html)
- [Basiswettenbestand, wetten.overheid.nl](https://wetten.overheid.nl/)
- [Légifrance, LEGI database (open data)](https://www.data.gouv.fr/fr/datasets/legi-codes-lois-et-reglements-consolides/)
