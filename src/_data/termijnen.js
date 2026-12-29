// Wat geldt wanneer: de kaarten van de rolodex op de homepage en de lijst op /wat-geldt-wanneer/.
// Volgorde maakt niet uit; de site sorteert op datum. Per termijn:
//   datum  dag waarop de regel gaat gelden    titel  op de kaart, hooguit 52 tekens (twee regels op een telefoon)
//   regel  wet en artikel                     uitleg één zin voor de lijst
//   bron   wettekst op EUR-Lex                stuk   bestandsnaam uit src/stukken/ zonder .md
// Zet `nagekeken` op de dag waarop je álle datums weer tegen de wettekst hebt gehouden.
const AI_ACT = "https://eur-lex.europa.eu/eli/reg/2024/1689/oj";
const OMNIBUS = "https://eur-lex.europa.eu/eli/reg/2026/1744/oj";

export default {
  nagekeken: new Date("2026-12-22"),
  lijst: [
    {
      datum: new Date("2025-01-17"),
      titel: "DORA voor de financiële sector",
      regel: "DORA, art. 64",
      uitleg: "Regels voor de digitale weerbaarheid van onder meer banken en verzekeraars, ook voor de ICT die een instelling inkoopt.",
      bron: "https://eur-lex.europa.eu/eli/reg/2022/2554/oj",
      stuk: "uitstel-als-val",
    },
    {
      datum: new Date("2025-02-02"),
      titel: "Verboden AI-praktijken, zoals sociale scoring",
      regel: "AI Act, art. 5",
      uitleg: "Ook het ongericht verzamelen van gezichtsbeelden van internet valt hieronder.",
      bron: AI_ACT,
      stuk: "ai-act-2-augustus",
    },
    {
      datum: new Date("2025-08-02"),
      titel: "Plichten voor aanbieders van algemene AI-modellen",
      regel: "AI Act, hoofdstuk V",
      uitleg: "Het gaat om AI-modellen voor algemene doeleinden, zoals de grote taalmodellen. Boetes voor deze aanbieders kunnen pas vanaf 2 augustus 2026.",
      bron: AI_ACT,
      stuk: "ai-act-2-augustus",
    },
    {
      datum: new Date("2026-08-02"),
      titel: "Transparantie over chatbots en deepfakes",
      regel: "AI Act, art. 50 en 101",
      uitleg: "Mensen moeten weten dat ze met een machine praten, en deepfakes moeten als zodanig kenbaar zijn. Vanaf deze dag kan de Commissie ook boetes opleggen aan aanbieders van AI-modellen voor algemene doeleinden.",
      bron: AI_ACT,
      stuk: "ai-act-2-augustus",
    },
    {
      datum: new Date("2026-12-02"),
      titel: "Verbod op nudify-apps, markering ook bij oudere AI",
      regel: "AI Act, art. 5 en 111, lid 4",
      uitleg: "Het verbod geldt voor AI die zonder toestemming intieme beelden van iemand maakt, en voor AI die materiaal van seksueel misbruik van kinderen maakt. Systemen die al vóór 2 augustus 2026 op de markt waren, moeten synthetische uitvoer nu ook machineleesbaar markeren.",
      bron: OMNIBUS,
      stuk: "ai-act-2-augustus",
    },
    {
      datum: new Date("2027-01-12"),
      titel: "Geen overstapkosten meer bij clouddiensten",
      regel: "Data Act, art. 29",
      uitleg: "Tot die dag mogen aanbieders nog verlaagde kosten rekenen.",
      bron: "https://eur-lex.europa.eu/eli/reg/2023/2854/oj",
      stuk: "cloud-12-januari",
    },
    {
      datum: new Date("2027-01-18"),
      titel: "AVG-register alleen nog bij hoog risico",
      regel: "AVG, art. 30, lid 5",
      uitleg: "Voor organisaties waar minder dan duizend mensen werken. Voor een verwerking met een waarschijnlijk hoog risico blijft het register verplicht.",
      bron: "https://eur-lex.europa.eu/eli/reg/2026/2835/oj",
      stuk: "register-onder-duizend",
    },
    {
      datum: new Date("2027-08-02"),
      titel: "In elke lidstaat een testomgeving voor AI",
      regel: "AI Act, art. 57",
      uitleg: "Uiterlijk op deze dag moet er per lidstaat ten minste één werken.",
      bron: OMNIBUS,
      stuk: "ai-act-2-augustus",
    },
    {
      datum: new Date("2027-12-02"),
      titel: "Hoog risico: eisen voor AI bij krediet en werving",
      regel: "AI Act, bijlage III",
      uitleg: "Ook systemen voor onderwijs en toegang tot essentiële diensten staan in bijlage III. De datum was 2 augustus 2026.",
      bron: OMNIBUS,
      stuk: "uitstel-als-val",
    },
    {
      datum: new Date("2028-08-02"),
      titel: "Hoog risico: eisen voor AI in producten",
      regel: "AI Act, bijlage I",
      uitleg: "Bijvoorbeeld in medische hulpmiddelen. De datum was 2 augustus 2027.",
      bron: OMNIBUS,
      stuk: "ai-act-2-augustus",
    },
  ].sort((a, b) => a.datum - b.datum),
};
