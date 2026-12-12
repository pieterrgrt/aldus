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

  // Vaste soorten opdrachten, zonder prijs: die spreekt Pieter per organisatie af. Leeg = geen blok "Aanbod".
  aanbod: [
    {
      titel: "Agentscan",
      tekst: "Twee dagen. Welke taken zijn geschikt voor een agent, welke niet, en waarom. Eindigt met een rapport en een voorstel voor één pilot.",
    },
    {
      titel: "Regelcheck",
      tekst: "Anderhalve dag. Een lijst van de AI-systemen in huis, hun risicoklasse en de plichten die nu gelden.",
    },
    {
      titel: "Pilot",
      tekst: "Ongeveer zes dagen. Eén agent in gebruik, op een server in de EU, met een goedkeuringsstap voor een medewerker en documentatie.",
    },
    {
      titel: "Agent met papieren",
      tekst: "Scan, regelcheck en pilot samen, met een dossier waarin staat wat de agent doet en op welke regels dat steunt.",
    },
    {
      titel: "AI-register",
      tekst: "Een ingevuld register van de AI-systemen in je organisatie. Per systeem staan erin: de risicoklasse onder de AI Act, de plichten die nu gelden (met datum) en wie verantwoordelijk is. Je houdt het daarna zelf bij.",
    },
    {
      titel: "AI Act- en DORA-check",
      tekst: "Voor kleine financiële partijen. Welke systemen vallen onder bijlage III van de AI Act, wat eisen DORA en de AVG nu al, en wat moet er klaar zijn vóór 2 december 2027?",
    },
    {
      titel: "Aanbestedingscheck soevereine cloud",
      tekst: "Voor aanbestedende diensten: een checklist en een conceptclausule voor clouddiensten. Welk SEAL-niveau, met welk bewijs, wat gebeurt er bij een buitenlands bevel, en wie beheert de sleutels?",
    },
    {
      titel: "Minder afhankelijk",
      tekst: "Per soort gegevens zoeken we uit waar ze nu staan en welke stap past: andere instellingen, een Europese aanbieder of een eigen server. Bij elke stap staat een inschatting van tijd en kosten.",
    },
    {
      titel: "Eigen AI-werkomgeving",
      tekst: "Voor een zelfstandige of klein kantoor zet ik een AI-werkomgeving op een server in de EU op, met het geheugen in gewone bestanden, een agent en koppelingen met agenda en mail. Onderhoud daarna in overleg.",
    },
    {
      titel: "Workshop AI Act",
      tekst: "Een halve dag met je team: wat geldt er sinds 2 augustus 2026, wat is uitgesteld, en wat betekent dat voor de systemen die jullie gebruiken?",
    },
  ],
  aanbodNoot: "Omvang en prijs spreek ik per opdracht af met de organisatie.",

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
