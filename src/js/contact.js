// Verstuurt het formulier op /contact/ naar de dienst in contact/. Lukt het niet, dan blijft de tekst staan.
const formulier = document.getElementById("contactformulier");
const melding = document.getElementById("contactmelding");
formulier.hidden = false;
formulier.addEventListener("submit", async (event) => {
  event.preventDefault();
  const knop = formulier.querySelector("button");
  knop.disabled = true;
  melding.textContent = "";
  try {
    const antwoord = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(formulier))),
    });
    const { fout } = await antwoord.json();
    melding.textContent = antwoord.ok ? "Je bericht is verstuurd. Het antwoord komt per mail." : fout;
    if (antwoord.ok) {
      melding.focus(); // de knop met de focus verdwijnt
      formulier.hidden = true;
    }
  } catch {
    melding.textContent = `Je bericht is niet verstuurd. Probeer het later opnieuw of mail naar ${formulier.dataset.email}.`;
  } finally {
    knop.disabled = false;
  }
});
