// Gastheer voor de letterkast op de homepage van Aldus Lab: tekent de figuur in [data-letterkast].
// Versiering: zonder JavaScript blijft het vak leeg en verborgen. De read-out toont de letter van het vak onder de muis.
window.hairline = (figure) => {
  const stage = document.querySelector("[data-letterkast]");
  if (!stage) return;
  HL.inject(document);
  stage.setAttribute("data-hairline", figure.name);
  const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
  const uit = document.createElement("p");
  uit.className = "letterkast-lees";
  stage.after(uit);
  const read = {
    get textContent() { return uit.textContent; },
    set textContent(v) { uit.textContent = v === "rest" ? "" : String(v ?? ""); },
  };
  figure.mount({ stage, svg, read }, figure.range[1]);
};
