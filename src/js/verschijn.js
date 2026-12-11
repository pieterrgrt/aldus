// Laat rijen en blokken onder de vouw rustig binnenkomen (één keer, 24px omhoog).
// Zonder JavaScript of met "minder beweging" staat alles gewoon meteen in beeld.
(() => {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const doelen = document.querySelectorAll(
    ".rijen > li, .werk > li, .aanbod > li, .blok > .sectiekop, .aanmelden, .contact, .woordmerk"
  );
  const kijker = new IntersectionObserver((items) => {
    for (const item of items) {
      if (!item.isIntersecting) continue;
      item.target.classList.add("te-zien");
      kijker.unobserve(item.target);
    }
  }, { rootMargin: "0px 0px -8% 0px" });
  for (const el of doelen) {
    if (el.getBoundingClientRect().top < window.innerHeight) continue;
    el.classList.add("wacht");
    kijker.observe(el);
  }
})();
