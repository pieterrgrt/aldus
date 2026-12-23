export default {
  // Staat aan: de winkel is te zien op alduslab.eu. Op false zetten om hem weer alleen
  // lokaal (npm start) te tonen. Een los product verberg je met `concept: true`.
  klaar: true,

  titel: "Winkel",
  intro: "Hier staat wat ik zelf gebruik om met Claude aan regelgeving en teksten te werken: downloads, en sessies voor wie het liever samen opzet. De prijs spreek ik per bestelling af.",

  // Aan wie de winkel verkoopt en hoe een bestelling loopt. Staat op de winkelpagina en bij elk
  // product dat te koop is. Consumenten krijgen de verplichte gegevens (§ 312d BGB, Art. 246a EGBGB)
  // en de herroepingsinformatie bij het aanbod per mail.
  klanten: "Ik verkoop aan ondernemers, organisaties en consumenten. Zet in je mail of je voor je werk of als consument koopt.",
  bestelwijze: "Een aanvraag verplicht je tot niets. Je krijgt per mail een aanbod met de totaalprijs, de levering en de manier van betalen. Pas als je daar per mail mee akkoord gaat, is er een bestelling.",
  herroeping: "Consumenten kunnen een bestelling in de regel binnen veertien dagen herroepen, zonder reden. De uitleg en het herroepingsformulier krijg je bij het aanbod.",
  // Vul deze twee in vóór de eerste verkoop aan een consument (§ 312j Abs. 1 BGB).
  // Leeg: de regel staat niet op de site.
  betalen: "",   // bijvoorbeeld: "Betalen kan per bankoverschrijving."
  leveren: "",   // bijvoorbeeld: "Ik lever aan klanten in Nederland, Duitsland en België."

  // Wie geen betaallink heeft, krijgt een knop om per mail een aanbod te vragen.
  email: "pieter@regoort.me",
  onderwerp: "Aanvraag via alduslab.eu",
  // Onderwerp van de mail voor producten met `wachtlijst: true`.
  wachtlijstOnderwerp: "Wachtlijst via alduslab.eu",

  // Staat onder elk product en onder de winkel. Laat dit staan: Claude is een merk van Anthropic.
  disclaimer: "Aldus Lab is een zelfstandige site en niet verbonden aan Anthropic. Claude is een merk van Anthropic. Voor de producten die met Claude werken, heb je je eigen Claude-account of API-sleutel nodig.",
};
