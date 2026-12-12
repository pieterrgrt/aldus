export default {
  // Staat aan: het consultancy-gedeelte is te zien op alduslab.eu. Op false zetten om het
  // weer alleen lokaal (npm start) te tonen.
  klaar: true,

  titel: "Consultancy",
  intro: "Ik help familiebedrijven, mkb en kleine financiële partijen in Nederland en Vlaanderen om AI-agents in te zetten op een manier die de AI Act, de AVG en DORA toestaan. Ik ben jurist en bouw de agents zelf.",

  // De soorten werk. Kort: een kop en twee, drie zinnen per soort.
  werk: [
    {
      titel: "Naar een agentic organisatie",
      tekst: "Ik zoek met je uit welk werk een agent kan doen. Daarna bouw ik een eerste agent, waarbij een medewerker goedkeurt wat hij doet, en zet ik die in gebruik op een server in de EU. Je houdt een werkende agent over, met documentatie.",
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
      tekst: "Ongeveer zes dagen. Eén agent in gebruik, op een server in de EU, met een goedkeuringsstap voor een medewerker en documentatie.",
      prijs: "vanaf € 2.600",
    },
    {
      titel: "Agent met papieren",
      tekst: "Scan, regelcheck en pilot samen, met een dossier waarin staat wat de agent doet en op welke regels dat steunt.",
      prijs: "vanaf € 3.900",
    },
  ],
  aanbodNoot: "Prijzen exclusief btw.",

  // Achtergrond: waarom ik dit kan. Zolang er geen projecten online staan, is dit het bewijs.
  achtergrond: {
    titel: "Achtergrond",
    punten: [
      "Bij Ariadnah Solutions (2025–26) hielp ik financiële dienstverleners te bepalen of en hoe de Digital Operational Resilience Act (DORA) op hen van toepassing is.",
      "Ik volg de LL.M. Europees en rechtsvergelijkend recht aan de Humboldt-Universität zu Berlin, na een jaar Europees economisch en digitaal recht aan Paris-Panthéon-Assas.",
      'Ik gebruik zelf elke dag agents op mijn eigen server. Wat ik bouwde, staat op <a href="https://pieter.regoort.me/nl/#agents">pieter.regoort.me</a>.',
    ],
  },

  // Contact. Leeg e-mailadres = geen contactblok.
  contact: {
    email: "pieter@regoort.me",
    tekst: "Stuur een mail met een paar zinnen over je situatie. Ik antwoord binnen twee werkdagen.",
    onderwerp: "Vraag via alduslab.eu",
  },
};
