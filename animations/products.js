/* ============================================================
   PRODUTOS — microinterações de hover (desktop, subtis)
   Linha de destaque + leve elevação + zoom suave da imagem
   ============================================================ */

/* global gsap */

(function initProducts() {
  const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!isFine || reduce) return;

  document.querySelectorAll(".product-card").forEach((card) => {
    const media = card.querySelector(".product-media img");
    const title = card.querySelector(".product-body h3");

    // linha decorativa que cresce sob o título
    const line = document.createElement("span");
    line.className = "product-line";
    line.setAttribute("aria-hidden", "true");
    const body = card.querySelector(".product-body");
    if (body && title) title.after(line);

    gsap.set(line, { scaleX: 0, transformOrigin: "left center" });

    const md = gsap.matchMedia();

    md.add("(hover: hover)", () => {
      const enter = () => {
        gsap.to(media, { scale: 1.04, duration: 0.5, ease: "power2.out", overwrite: true });
        if (title) gsap.to(title, { y: -3, duration: 0.35, ease: "power2.out" });
        if (line) gsap.to(line, { scaleX: 1, duration: 0.4, ease: "power2.out" });
      };
      const leave = () => {
        gsap.to(media, { scale: 1, duration: 0.6, ease: "power2.out", overwrite: true });
        if (title) gsap.to(title, { y: 0, duration: 0.35, ease: "power2.out" });
        if (line) gsap.to(line, { scaleX: 0, duration: 0.4, ease: "power2.out" });
      };
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", leave);
    });
  });
})();
