import nodemailer from "nodemailer";
import { maakServer } from "./app.mjs";

const { SMTP_URL, MAIL_VAN, MAIL_AAN = "pieter@regoort.me", PORT = 3000 } = process.env;
if (!SMTP_URL || !MAIL_VAN) {
  console.error("Zet SMTP_URL en MAIL_VAN in .env (zie .env.example).");
  process.exit(1);
}
// Korter dan de 60 seconden van nginx, zodat de bezoeker onze eigen melding krijgt als de mailserver hangt.
const url = new URL(SMTP_URL);
for (const [naam, ms] of [["connectionTimeout", 10000], ["greetingTimeout", 10000], ["socketTimeout", 20000]]) {
  if (!url.searchParams.has(naam)) url.searchParams.set(naam, ms);
}
const post = nodemailer.createTransport(url.href);
maakServer({ stuur: (mail) => post.sendMail({ from: MAIL_VAN, ...mail }), ontvanger: MAIL_AAN }).listen(PORT);
