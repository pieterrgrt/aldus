// De dienst achter het contactformulier (contact/app.mjs), zonder echte mailserver.
import assert from "node:assert/strict";
import test from "node:test";
import { maakRemmer, maakServer } from "../contact/app.mjs";

const GOED = { naam: "Ada\r\nBcc: x@example.org", email: "ada@example.org", bericht: "Klopt dit?\r\nGroet" };

async function metServer(stuur, werk) {
  const server = maakServer({ stuur, ontvanger: "ik@example.org" }).listen(0, "127.0.0.1");
  await new Promise((klaar) => server.once("listening", klaar));
  const post = (data, ip = "192.0.2.1", kop = {}) =>
    fetch(`http://127.0.0.1:${server.address().port}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Forwarded-For": `198.51.100.9, ${ip}`, ...kop },
      body: typeof data === "string" ? data : JSON.stringify(data),
    });
  try {
    await werk(post);
  } finally {
    server.closeAllConnections();
    server.close();
  }
}

test("een bericht gaat als platte tekst naar het vaste adres", async () => {
  const post = [];
  await metServer(async (mail) => post.push(mail), async (verstuur) => {
    assert.equal((await verstuur({ ...GOED, to: "ander@example.org" })).status, 200);
  });
  assert.deepEqual(post, [{
    to: "ik@example.org",
    replyTo: "ada@example.org",
    subject: "Contactformulier alduslab.eu",
    text: "Van: Ada Bcc: x@example.org <ada@example.org>\n\nKlopt dit?\nGroet\n",
  }]);
});

test("ongeldige invoer en bots versturen niets", async () => {
  await metServer(async () => assert.fail("er ging toch een mail uit"), async (verstuur) => {
    for (const email of ["", "geen-adres", "a@example.org,b@example.org", "a@example.org\nBcc: b@example.org", '"a"@example.org', 5]) {
      assert.equal((await verstuur({ ...GOED, email })).status, 400, String(email));
    }
    for (const bericht of ["", "  ", "x".repeat(5001), null]) assert.equal((await verstuur({ ...GOED, bericht })).status, 400);
    assert.equal((await verstuur({ ...GOED, website: "https://example.org" })).status, 200);
    assert.equal((await verstuur("null")).status, 400);
    assert.equal((await verstuur("{")).status, 400);
    assert.equal((await verstuur({ ...GOED, bericht: "x".repeat(50_000) })).status, 413);
    assert.equal((await verstuur(GOED, "192.0.2.1", { "Content-Type": "text/plain" })).status, 415);
  });
});

test("hooguit vijf per IP-adres en twintig samen", async () => {
  let aantal = 0;
  await metServer(async () => { aantal += 1; }, async (verstuur) => {
    for (let i = 0; i < 5; i += 1) assert.equal((await verstuur(GOED)).status, 200);
    assert.equal((await verstuur(GOED)).status, 429);
    for (let i = 0; i < 15; i += 1) assert.equal((await verstuur(GOED, `192.0.2.${i + 10}`)).status, 200);
    const te = await verstuur(GOED, "192.0.2.99");
    assert.equal(te.status, 429);
    assert.match((await te.json()).fout, /ik@example\.org/);
  });
  assert.equal(aantal, 20);
});

test("na een uur mag het weer", () => {
  let nu = 0;
  const mag = maakRemmer(1, () => nu);
  assert.deepEqual([mag("a"), mag("a")], [true, false]);
  nu = 60 * 60 * 1000;
  mag.opruimen();
  assert.equal(mag("a"), true);
});

test("lukt de mail niet, dan staat het adres in de melding", async () => {
  await metServer(async () => { throw new Error("mailserver weg"); }, async (verstuur) => {
    const antwoord = await verstuur(GOED);
    assert.equal(antwoord.status, 503);
    assert.match((await antwoord.json()).fout, /niet verstuurd.*ik@example\.org/);
  });
});
