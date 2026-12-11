export default {
  titel: "Aldus Lab",
  // Beschrijving voor zoekmachines, deellinks en de feed (niet zichtbaar op de pagina).
  ondertitel: "Een publicatie van Pieter Regoort over taal, vorm en Europese regelgeving.",

  // Kop van de homepage: "Aldus" blijft staan, het wiel draait langs bronnen van gezag.
  // Kort houden (max. ~14 tekens), anders past een woord op de telefoon niet op één regel.
  // Het laatste woord is waar het wiel bij het laden op stilvalt (en wat zonder JavaScript staat).
  wiel: ["artikel 50", "het Hof", "overweging 27", "de Raad", "de A-G", "het Verdrag", "de AVG", "het arrest", "de AI Act", "de tekst"],
  // Hoofddomein; zie docs/domein.md.
  url: "https://alduslab.eu",
  taal: "nl",
  auteur: "Pieter Regoort",
  // Persoonlijke site; staat op /over/, in de voet en in de RSS-feed.
  auteurUrl: "https://pieter.regoort.me",

  // Korte regel onder de ondertitel op de homepage: wie schrijft er, en wat is er nog meer.
  // HTML mag; de links verwijzen naar pagina's in dezelfde taal.
  intro: 'Een publicatie van <a href="/over/">Pieter Regoort</a>, jurist in Berlijn, over taal, vorm en Europese regelgeving. Daarnaast help ik organisaties met AI-agents en de regels eromheen: zie <a href="/consultancy/">consultancy</a>.',

  // Engelse versie (alles onder /en/). Wat hier niet staat, is gelijk aan het Nederlands.
  en: {
    ondertitel: "A publication by Pieter Regoort on language, form and European regulation.",
    // Links ook een wiel: vertalingen van "aldus", stil op "Per" (juridisch Engels: "per the Court").
    wielLinks: ["Aldus", "Ainsi", "Così", "Also", "Así", "Zo", "Thus", "Per"],
    wiel: ["Article 50", "the Court", "Recital 27", "the Council", "the AG", "the Treaty", "the GDPR", "the judgment", "the AI Act", "the text"],
    intro: 'A publication by <a href="/en/about/">Pieter Regoort</a>, a law graduate in Berlin, on language, form and European regulation. I also help organisations with AI agents and the rules around them: see <a href="/en/consulting/">consulting</a>.',
  },
};
