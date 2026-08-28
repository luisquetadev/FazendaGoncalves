/* ============================================================
   HERO — animação cinematográfica de entrada
   Sequência: imagem → overlay → headline (stagger) → sub → CTAs
   ============================================================ */

/* global gsap, ScrollTrigger */

(function initHero() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const img = hero.querySelector(".hero-img");
  const overlay = hero.querySelector(".hero-overlay");
  const eyebrow = hero.querySelector(".hero-eyebrow");
  const words = Array.from(hero.querySelectorAll(".hero-title .word"));
  const sub = hero.querySelector(".hero-sub");
  const actions = hero.querySelector(".hero-actions");
  const scroll = hero.querySelector(".hero-scroll");
  const decoLeaf = document.querySelector(".deco-hero-leaf");

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Estado inicial (filme)
  gsap.set(img, { scale: 1.15 });
  gsap.set(overlay, { opacity: 0 });
  gsap.set(words, { yPercent: 115 });
  gsap.set([eyebrow, sub, actions, scroll], { autoAlpha: 0 });
  if (decoLeaf) gsap.set(decoLeaf, { autoAlpha: 0, scale: 0.8, rotation: -6 });

  if (reduce) {
    gsap.set(img, { scale: 1 });
    gsap.set(overlay, { opacity: 1 });
    gsap.set(words, { yPercent: 0 });
    gsap.set([eyebrow, sub, actions, scroll], { autoAlpha: 1 });
    if (decoLeaf) gsap.set(decoLeaf, { autoAlpha: 1, scale: 1, rotation: 0 });
    return;
  }

  const tl = gsap.timeline({ delay: 0.15 });

  tl.to(img, { scale: 1, duration: 1.6, ease: "power2.out" })
    .to(overlay, { opacity: 1, duration: 0.9, ease: "power1.out" }, "-=1.1")
    .to(eyebrow, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.4")
    .to(words, {
      yPercent: 0,
      duration: 1.0,
      ease: "power4.out",
      stagger: 0.09
    }, "-=0.3")
    .to(sub, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.55")
    .to(actions, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.45")
    .to(scroll, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.4");

  // Folha decorativa entra por último, com um balanço quase imperceptível
  if (decoLeaf) {
    tl.to(decoLeaf, { autoAlpha: 1, scale: 1, rotation: 0, duration: 1.0, ease: "power2.out" }, "-=0.5")
      .fromTo(decoLeaf.querySelectorAll("path"),
        { strokeDashoffset: 600 },
        { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, "-=0.6")
      .to(decoLeaf, { rotation: 3, duration: 3.5, ease: "sine.inOut", repeat: -1, yoyo: true }, "+=0.6");
  }

  // Parallax subtil da foto ao sair (desktop / tablet)
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px)", () => {
    gsap.to(img, {
      yPercent: 10,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  });
  mm.add("(min-width: 641px) and (max-width: 1023px)", () => {
    gsap.to(img, {
      yPercent: 5,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  });
  mm.add("(max-width: 640px)", () => {
    gsap.set(img, { clearProps: "transform" });
  });
})();
