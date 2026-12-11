---
title: Moving to an AI workspace of my own
slug: own-ai-workspace
samenvatting: I am taking my work with AI out of the app and onto my own server. Not to get away from Claude, but to be able to switch.
date: 2026-10-26
---

Over the past year I did more and more of my work in the Claude app: research, drafts, planning, and the projects for my languages and my studies. The app remembered who I am, which projects I have and how I want to be worked with. That is convenient. It also means that a large part of my working memory sat in one app of one company.

This week I am moving that environment to my own server.

## What "AI-independent" means here

To be honest: I keep using Claude, through Claude Code, which is itself an Anthropic product. Independent therefore does not mean I no longer use an American model. It means my data, my memory, my tasks and my integrations are not locked into an app. If tomorrow I want a different model or a different agent, I only have to replace that program, and nothing else.

## The setup

Four principles:

- **My own formats.** The memory becomes a folder of plain Markdown files in my Obsidian vault: a profile, preferences, and one file per ongoing project, topic or person. Code lives in git. Integrations with calendar, reminders and mail run through MCP servers I host myself.
- **My own server.** Everything runs on my Hetzner server in Nuremberg, under a separate user, reachable only through a private network.
- **Phone first.** I must be able to do everything from my iPhone. That works with a mobile app connected to the server.
- **The agent is replaceable.** I do not use features that exist in only one agent if it can be done another way.

The morning briefing and the weekly planning now run as scheduled tasks on the server, with the same sources as before.

## Why this is also a legal question

Since 12 September 2025 the Data Act has given rights when switching between cloud services, and software as a service falls under it too. Providers must make switching possible and from 12 January 2027 may no longer charge for it. The GDPR also gives a right to portability of personal data (Article 20).

But those rights concern data a service already holds in a usable form. The memory of an AI assistant, the way it has organised your projects and what it has learned about your preferences, fits that poorly. What you can export is often a list of conversations, not the structure that made it useful.

The lesson for organisations now introducing AI assistants: think before introduction about where the memory will live. Whoever keeps it in their own formats can switch provider later. Whoever lets it grow inside the app only discovers on leaving how much was in it.

## What it cost

A weekend to set up; the fine-tuning is still going on. I already had the server. Most of the work was moving the memory: writing out everything the app knew about me, by topic, and checking whether it was still correct. That was a good clean-up in itself.

## Sources

- [Regulation (EU) 2023/2854 (Data Act), Chapter VI](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)
- [Regulation (EU) 2016/679 (GDPR), Article 20](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- [Model Context Protocol](https://modelcontextprotocol.io/)
