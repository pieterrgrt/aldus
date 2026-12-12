export default {
  // Staat aan: het consultancy-gedeelte is te zien op alduslab.eu. Op false zetten om het
  // weer alleen lokaal (npm start) te tonen.
  klaar: true,

  titel: "Consultancy",
  intro: "Agents die werken en die mogen. Ik ben jurist met een Europese opleiding en ik bouw de pijplijnen zelf, voor familiebedrijven, mkb en kleine financiële partijen in Nederland en Vlaanderen.",

  // De soorten werk. Kort: een kop en twee, drie zinnen per soort.
  werk: [
    {
      titel: "Naar een agentic organisatie",
      tekst: "Ik zoek met je uit welk werk een agent kan doen, bouw een eerste agent met een menselijke poort ervoor en zet die in productie, EU-gehost. Je houdt een werkende agent over, met de documentatie erbij.",
    },
    {
      titel: "Regelwerk",
      tekst: "Ik breng in kaart welke AI-systemen je organisatie gebruikt, welke plichten daaruit volgen onder de AI Act, de AVG en voor financiële partijen DORA, en wat daar nu al van geldt. Elke regelcheck noemt de datum waarop hij klopte.",
    },
  ],

  // Vaste producten met een vaste prijs. Leeg = geen blok "Aanbod".
  aanbod: [
    {
      titel: "Agentscan",
      tekst: "Twee dagen. Welke taken zijn geschikt voor een agent, welke niet, en waarom. Eindigt met een rapport en een voorstel voor één pilot.",
      prijs: "€ 950",
    },
    {
      titel: "Regelcheck",
      tekst: "Anderhalve dag. Een lijst van de AI-systemen in huis, hun risicoklasse en de plichten die nu gelden.",
      prijs: "€ 700",
    },
    {
      titel: "Pilot",
      tekst: "Eén agent in productie, EU-gehost, met een menselijke poort en documentatie. Ongeveer zes dagen.",
      prijs: "vanaf € 2.600",
    },
    {
      titel: "Agent met papieren",
      tekst: "Scan, regelcheck en pilot samen, met een dossier dat de agent verantwoordt.",
      prijs: "vanaf € 3.900",
    },
  ],
  aanbodNoot: "Prijzen exclusief btw.",

  // Achtergrond: waarom ik dit kan. Zolang er geen projecten online staan, is dit het bewijs.
  achtergrond: {
    titel: "Achtergrond",
    punten: [
      "DORA in de praktijk: bij Ariadnah Solutions (2025–26) hielp ik financiële dienstverleners te bepalen of en hoe de Digital Operational Resilience Act op hen van toepassing is.",
      "Europees recht als vak: LL.M. Europees en rechtsvergelijkend recht aan de Humboldt-Universität zu Berlin, na een jaar Europees economisch en digitaal recht aan Paris-Panthéon-Assas.",
      'Agents die ik zelf elke dag gebruik, op mijn eigen server: zie wat ik bouwde op <a href="https://pieter.regoort.me/nl/#agents">pieter.regoort.me</a>.',
    ],
  },

  // Contact. Leeg e-mailadres = geen contactblok.
  contact: {
    email: "pieter@regoort.me",
    tekst: "Een vraag of een idee? Stuur een mail met een paar zinnen over de situatie; ik antwoord binnen twee werkdagen.",
    onderwerp: "Vraag via alduslab.eu",
  },
};
