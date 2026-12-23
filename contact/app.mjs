// Neemt berichten van het formulier op /contact/ aan en mailt ze naar het adres uit het impressum.
// De ontvanger staat vast en de bezoeker krijgt geen kopie, dus niemand kan er anderen mee mailen.
// Er wordt niets opgeslagen.
import { createServer } from "node:http";

const EMAIL = /^[^\s@,;:<>()[\]"\\]{1,64}@[^\s@,;:<>()[\]"\\]{1,190}\.[^\s@,;:<>()[\]"\\]{2,}$/;
const MAX_BERICHT = 5000;
const MAX_NAAM = 100;
const MAX_BODY = 40_000;
const UUR = 60 * 60 * 1000;

class Fout extends Error {
  constructor(status, tekst) {
    super(tekst);
    this.status = status;
  }
}

// Hooguit `max` keer per uur per sleutel. Oude sleutels (IP-adressen) verdwijnen bij het opruimen.
export function maakRemmer(max, nu = Date.now) {
  const vensters = new Map();
  const mag = (sleutel) => {
    const venster = vensters.get(sleutel);
    if (!venster || venster.tot <= nu()) {
      vensters.set(sleutel, { tot: nu() + UUR, aantal: 1 });
      return true;
    }
    venster.aantal += 1;
    return venster.aantal <= max;
  };
  mag.opruimen = () => {
    for (const [sleutel, { tot }] of vensters) if (tot <= nu()) vensters.delete(sleutel);
  };
  return mag;
}

async function leesJson(req) {
  if (!(req.headers["content-type"] ?? "").startsWith("application/json")) throw new Fout(415, "Stuur JSON.");
  let body = "";
  req.setEncoding("utf8");
  for await (const stuk of req) {
    body += stuk;
    if (body.length > MAX_BODY) throw new Fout(413, "Het bericht is te groot.");
  }
  try {
    return Object(JSON.parse(body));
  } catch {
    throw new Fout(400, "Ongeldige JSON.");
  }
}

const tekstVan = (waarde) => (typeof waarde === "string" ? waarde : "");

/** `stuur({ to, replyTo, subject, text })` verstuurt de mail; `ontvanger` is het adres uit het impressum. */
export function maakServer({ stuur, ontvanger }) {
  const perIp = maakRemmer(5);
  const samen = maakRemmer(20);

  async function bericht(req) {
    const { naam, email, bericht, website } = await leesJson(req);
    if (website) return; // verborgen veld: alleen bots vullen het in
    const adres = tekstVan(email).trim();
    const tekst = tekstVan(bericht).replace(/\r\n/g, "\n").trim();
    if (!EMAIL.test(adres)) throw new Fout(400, "Vul een geldig e-mailadres in.");
    if (!tekst || tekst.length > MAX_BERICHT) throw new Fout(400, `Schrijf een bericht van hooguit ${MAX_BERICHT} tekens.`);
    // De nginx op de server zet het adres van de bezoeker achteraan.
    const ip = tekstVan(req.headers["x-forwarded-for"]).split(",").pop().trim();
    if (!perIp(ip) || !samen("")) throw new Fout(429, `Er zijn nu te veel berichten verstuurd. Mail naar ${ontvanger}.`);
    const wie = tekstVan(naam).replace(/\s+/g, " ").trim().slice(0, MAX_NAAM);
    try {
      await stuur({
        to: ontvanger,
        replyTo: adres,
        subject: "Contactformulier alduslab.eu",
        text: `Van: ${wie || "(geen naam)"} <${adres}>\n\n${tekst}\n`,
      });
    } catch (fout) {
      console.error("mail niet verstuurd:", fout.message);
      throw new Fout(503, `Je bericht is niet verstuurd. Probeer het later opnieuw of mail naar ${ontvanger}.`);
    }
  }

  const server = createServer(async (req, res) => {
    const antwoord = (status, inhoud) => {
      res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
      res.end(JSON.stringify(inhoud));
    };
    try {
      if (req.url !== "/api/contact") throw new Fout(404, "Niet gevonden.");
      if (req.method !== "POST") throw new Fout(405, "Alleen POST.");
      await bericht(req);
      antwoord(200, { ok: true });
    } catch (fout) {
      if (!(fout instanceof Fout)) console.error("onverwachte fout:", fout.message);
      antwoord(fout.status ?? 500, { fout: fout instanceof Fout ? fout.message : `Er ging iets mis. Mail naar ${ontvanger}.` });
    }
  });
  const timer = setInterval(() => [perIp, samen].forEach((remmer) => remmer.opruimen()), UUR);
  timer.unref();
  server.on("close", () => clearInterval(timer));
  return server;
}
