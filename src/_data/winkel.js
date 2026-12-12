export default {
  // Staat aan: de winkel is te zien op alduslab.eu. Op false zetten om hem weer alleen
  // lokaal (npm start) te tonen. Een los product verberg je met `concept: true`.
  klaar: true,

  titel: "Winkel",
  intro: "Hier staat wat ik zelf gebruik om met Claude aan regelgeving en teksten te werken: downloads die je meteen hebt, en sessies voor wie het liever samen opzet. De prijs spreek ik per bestelling af.",

  // Wie geen betaallink heeft, krijgt een knop om per mail te bestellen.
  email: "pieter@regoort.me",
  onderwerp: "Bestelling via alduslab.eu",
  // Onderwerp van de mail voor producten met `wachtlijst: true`.
  wachtlijstOnderwerp: "Wachtlijst via alduslab.eu",

  // Staat onder elk product en onder de winkel. Laat dit staan: Claude is een merk van Anthropic.
  disclaimer: "Aldus Lab is een zelfstandige site en niet verbonden aan Anthropic. Claude is een merk van Anthropic. Voor de producten die met Claude werken, heb je je eigen Claude-account of API-sleutel nodig.",
};
