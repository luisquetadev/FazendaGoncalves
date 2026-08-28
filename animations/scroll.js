/* ============================================================
   SCROLL — ScrollTrigger: reveals, split de títulos, parallax,
   processo, count-up das estatísticas
   ============================================================ */

/* global gsap, ScrollTrigger */

(function initScroll() {
  if (typeof ScrollTrigger === "undefined" || typeof gsap === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.matchMedia("(max-width: 768px)").matches;

  /* ------------------------------------------------------------
     Split de títulos importantes em palavras (sem SplitText)
     Preserva semântica: texto num aria-label, palavras em spans.
     ------------------------------------------------------------ */
  function splitWords(el) {
    if (el.dataset.splitDone) return null;
    const text = el.textContent.trim().replace(/\s+/g, " ");
    el.setAttribute("aria-label", text);
    el.setAttribute("role", "text");
    el.dataset.splitDone = "1";

    const frag = document.createElement("span");
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const t = walker.currentNode;
      const isEm = t.parentNode && t.parentNode.nodeName === "EM";
      const parts = t.nodeValue.split(/\s+/).filter(Boolean);
      t.nodeValue = "";
      parts.forEach((w) => {
        const sp = document.createElement("span");
        sp.className = "tw" + (isEm ? " tw-em" : "");
        sp.style.display = "inline-block";
        sp.textContent = w;
        frag.appendChild(sp);
      });
      nodes.push(t);
    }
    el.prepend(frag);
    return Array.from(frag.children);
  }

  function initTitleSplits() {
    document.querySelectorAll("[data-split]").forEach((title) => {
      const words = splitWords(title);
      if (!words) return;

      gsap.set(words, { yPercent: 110, opacity: 0 });

      gsap.to(words, {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.045,
        scrollTrigger: {
          trigger: title,
          start: "top 85%",
          once: true
        }
      });
    });
  }

  /* ------------------------------------------------------------
     Reveal genérico (batches por secção) — substitui o IO
     ------------------------------------------------------------ */
  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    // estado inicial via GSAP
    gsap.set(targets, { autoAlpha: 0, y: 24 });

    ScrollTrigger.batch(targets, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          overwrite: true,
          stagger: 0.1
        });
      }
    });
  }

  /* ------------------------------------------------------------
     Produtos: cards em stagger, destaque alternado subido
     ------------------------------------------------------------ */
  function initProducts() {
    const cards = document.querySelectorAll(".products-grid .product-card");
    if (!cards.length) return;

    gsap.set(cards, { autoAlpha: 0, y: 36 });

    ScrollTrigger.batch(cards, {
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.12
        });
      }
    });
  }

  /* ------------------------------------------------------------
     Nossa terra: imagem e texto entram de direções opostas
     (distâncias reduzidas em ecrãs pequenos)
     ------------------------------------------------------------ */
  function initLand() {
    const photo = document.querySelector(".land-photo");
    const content = document.querySelector(".land-content");
    const mm = gsap.matchMedia();
    if (photo) {
      mm.add("(min-width: 769px)", () => {
        gsap.fromTo(photo,
          { x: -40, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 1.1, ease: "power3.out",
            scrollTrigger: { trigger: photo, start: "top 82%", once: true }
          });
      });
      mm.add("(max-width: 768px)", () => {
        gsap.fromTo(photo,
          { y: 24, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: photo, start: "top 88%", once: true }
          });
      });
    }
    if (content) {
      mm.add("(min-width: 769px)", () => {
        gsap.fromTo(content,
          { x: 40, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 1.1, ease: "power3.out",
            scrollTrigger: { trigger: content, start: "top 82%", once: true }
          });
      });
    }
  }

  /* ------------------------------------------------------------
     Processo: revelação progressiva com leve deslocamento
     ------------------------------------------------------------ */
  function initProcess() {
    const items = document.querySelectorAll(".process-item");
    if (!items.length) return;

    gsap.set(items, { autoAlpha: 0, y: 30 });

    ScrollTrigger.batch(items, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.14
        });
      }
    });
  }

  /* ------------------------------------------------------------
     Estatísticas: count-up com GSAP + reveal dos stats
     ------------------------------------------------------------ */
  function initStats() {
    const stats = document.querySelectorAll(".stat");
    if (!stats.length) return;

    gsap.set(stats, { autoAlpha: 0, y: 24 });

    ScrollTrigger.batch(stats, {
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12
        });
        batch.forEach((s) => {
          const num = s.querySelector("[data-count]");
          if (num) animateNumber(num);
        });
      }
    });
  }

  function animateNumber(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || "";
    const prefix = el.dataset.prefix || "";

    if (target <= 0) {
      el.textContent = prefix + "0" + suffix;
      return;
    }
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.6,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = prefix + Math.floor(obj.val).toLocaleString("pt") + suffix;
      }
    });
  }

  /* ------------------------------------------------------------
     Desenho dos SVGs decorativos ao entrar na secção (stroke)
     ------------------------------------------------------------ */
  function initDecorativeDraw() {
    const decos = document.querySelectorAll(".deco-products, .deco-roots, .deco-process, .deco-contact");
    decos.forEach((svg) => {
      const paths = svg.querySelectorAll("path");
      if (!paths.length) return;
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 1.6,
        ease: "power2.inOut",
        stagger: 0.15,
        scrollTrigger: {
          trigger: svg,
          start: "top 88%",
          once: true
        }
      });
    });
  }

  /* ------------------------------------------------------------
     Parallax de profundidade em imagens grandes
     (wrapper fixo + img interna em movimento)
     ------------------------------------------------------------ */
  function initParallax() {
    const landImg = document.querySelector(".land-photo img");
    if (!landImg) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.set(landImg, { scale: 1.12 });
      gsap.fromTo(landImg,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ".land-photo",
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
    });
    mm.add("(min-width: 641px) and (max-width: 1023px)", () => {
      gsap.set(landImg, { scale: 1.08 });
      gsap.fromTo(landImg,
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: ".land-photo",
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
    });
    mm.add("(max-width: 640px)", () => {
      gsap.set(landImg, { scale: 1, clearProps: "transform" });
    });
  }

  /* ------------------------------------------------------------
     Ângola: mapa entra suavemente ao scroll
     ------------------------------------------------------------ */
  function initAngola() {
    const map = document.querySelector(".angola-map");
    if (map) {
      gsap.fromTo(map,
        { opacity: 0, y: 20, scale: 0.94 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: map, start: "top 85%", once: true }
        });
    }
  }

  /* ------------------------------------------------------------
     Reduced motion: revela tudo imediatamente
     ------------------------------------------------------------ */
  if (reduce) {
    gsap.set(".reveal", { autoAlpha: 1, y: 0 });
    gsap.set(".product-card, .process-item, .stat", { autoAlpha: 1, y: 0 });
    gsap.set(".land-photo, .land-content, .angola-map", { autoAlpha: 1, x: 0, y: 0, scale: 1 });
    gsap.set(".tw", { yPercent: 0, opacity: 1 });
    gsap.set(".deco path", { strokeDashoffset: 0 });
    return;
  }

  initTitleSplits();
  initScrollReveal();
  initProducts();
  initLand();
  initProcess();
  initStats();
  initDecorativeDraw();
  initParallax();
  initAngola();
})();
