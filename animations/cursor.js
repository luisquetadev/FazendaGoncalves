/* ============================================================
   CURSOR — ponto discreto (desktop) + follow subtil dos
   elementos decorativos (5-12px)
   ============================================================ */

/* global gsap */

(function initCursor() {
  const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!isFine || reduce) return;

  const dot = document.querySelector("[data-cursor-dot]");
  const deco = document.querySelectorAll(".deco-products, .deco-roots, .deco-process, .deco-contact");

  /* ------- ponto discreto ------- */
  if (dot) {
    gsap.set(dot, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(dot, "x", { duration: 0.3, ease: "power3.out" });
    const yTo = gsap.quickTo(dot, "y", { duration: 0.3, ease: "power3.out" });
    const scaleTo = gsap.quickTo(dot, "scale", { duration: 0.3, ease: "power2.out" });

    window.addEventListener("mousemove", (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    });

    const interactive = document.querySelectorAll("a, button, .btn, .product-card");
    interactive.forEach((el) => {
      el.addEventListener("mouseenter", () => scaleTo(2.2));
      el.addEventListener("mouseleave", () => scaleTo(1));
    });
  }

  /* ------- decorações seguem o cursor de forma muito subtil ------- */
  if (deco.length) {
    const perDeco = [];
    deco.forEach((el) => {
      const strength = 8;
      perDeco.push({
        el,
        strength,
        toX: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" }),
        toY: gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" })
      });
    });

    window.addEventListener("mousemove", (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5);
      const ny = (e.clientY / window.innerHeight - 0.5);
      perDeco.forEach((d) => {
        d.toX(nx * d.strength);
        d.toY(ny * d.strength);
      });
    });
  }
})();
