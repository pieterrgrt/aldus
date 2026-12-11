---
title: "Wunderkammer: a learning app of my own, with cards that do not stand alone"
slug: wunderkammer
samenvatting: I replaced Anki with an app of my own for reviewing. Not because Anki is bad, but because I wanted to see how things connect.
date: 2026-12-07
---

For years I reviewed with Anki: vocabulary, statutory provisions, painters, wine regions. Anki works. The algorithm makes sure you see a card again just before you would forget it. But every card stands on its own. That Caravaggio and Rubens were contemporaries, that a German word is related to a French one through Latin, or that a provision of the BGB has a counterpart in the Dutch Civil Code: you see none of it.

Since the end of October I have therefore been reviewing in an app of my own: Wunderkammer.

## The idea

A *Wunderkammer* is a cabinet of curiosities: a cupboard full of objects, ordered and labelled. That is also how the app is set up. Every card has a place in a structure: a hierarchy, links to other cards, a timeline or a map of the world. After the answer you see that context, and some cards test the structure itself: what belongs in between, what is this related to?

The reviewing itself I leave to FSRS, an open algorithm that Anki now uses too. That wheel did not need reinventing. I imported my old decks and their review history, so I did not have to start over.

## Three domains

What began as a successor to my general-knowledge decks soon grew broader.

- **Calque** is the language module. Words sit in a graph of cognates, loan translations and false friends, across my languages. What I come across during the day goes into an inbox, and the app turns it into cards with sentences that test the form.
- **Jura** gets its cards from Synoptikon, my comparative law app. What I mark there in a statutory provision or judgment becomes a card here, ordered by course and by week of the semester.
- **Philosophie** follows my philosophy courses.

## How it was built

I built the first version in a few days with Claude Code on my own server. I wrote a detailed specification (what the app must do, which services it must not touch, and that it has to work mainly on the phone) and let the agent build the phases one after another. Then I adjusted it myself, based on how it worked in daily use.

What I learned most is that an agent is good at building what you describe precisely, and that the value lies in the description. What should happen to my existing Anki data? Never read the live file directly; take a snapshot first. Which services on the server stay out of bounds? Those rules I had to think of myself.

## Why this is here

Aldus is about European regulation of AI and digital services. A learning app seems far removed from that. But whoever wants to know what AI agents can do in practice, and where you as the one commissioning them still have to think for yourself, learns most by building something with them that you use every day.

## Sources

- [FSRS, Free Spaced Repetition Scheduler](https://github.com/open-spaced-repetition/fsrs4anki)
- [Anki](https://apps.ankiweb.net/)
- [Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview)
