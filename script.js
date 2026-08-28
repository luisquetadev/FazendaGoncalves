/* ============================================================
   FAZENDA GONÇALVES — script.js
   Lógica funcional: nav, menu mobile, navegação ativa, ano.
   (Animações / reveals / contadores vivem em animations/)
   ============================================================ */

"use strict";

/* ------------------------------------------------------------
   Loaded (entrada do hero disparada pelo GSAP em animations/)
   ------------------------------------------------------------ */
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

/* ------------------------------------------------------------
   Navbar scrolled
   ------------------------------------------------------------ */
const nav = document.getElementById("nav");
function onScrollNav() {
  nav.classList.toggle("scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", onScrollNav, { passive: true });
onScrollNav();

/* ------------------------------------------------------------
   Navegação ativa por scroll
   ------------------------------------------------------------ */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.forEach((l) =>
          l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id)
        );
      }
    });
  },
  { rootMargin: "-45% 0px -45% 0px" }
);
sections.forEach((s) => sectionObserver.observe(s));

/* ------------------------------------------------------------
   Menu mobile premium (GSAP)
   ------------------------------------------------------------ */
const burger = document.getElementById("navBurger");
const mobileMenu = document.getElementById("mobileMenu");
const menuBackdrop = document.getElementById("menuBackdrop");
const menuLinks = Array.from(mobileMenu.querySelectorAll("a"));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let menuOpen = false;
let lastFocused = null;
let menuTween = null;

function closeMenu({ focusReturn = true } = {}) {
  if (!menuOpen) return;
  menuOpen = false;
  burger.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
  mobileMenu.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (menuTween) { menuTween.kill(); }

  if (typeof gsap !== "undefined" && !reduceMotion) {
    menuTween = gsap.timeline();
    menuTween.to(menuLinks, {
      y: 18, autoAlpha: 0, duration: 0.25, ease: "power2.in",
      stagger: 0.035, overwrite: true
    })
      .to(mobileMenu, { clipPath: "inset(0 0 100% 0)", duration: 0.45, ease: "power3.inOut", onComplete: () => {
        mobileMenu.style.visibility = "hidden";
      } }, "-=0.1")
      .to(menuBackdrop, { opacity: 0, duration: 0.4, ease: "power2.out", onComplete: () => {
        menuBackdrop.style.pointerEvents = "none";
      } }, "-=0.3");
  } else {
    mobileMenu.style.visibility = "hidden";
    menuBackdrop.style.opacity = 0;
    menuBackdrop.style.pointerEvents = "none";
    menuLinks.forEach((l) => { l.style.opacity = ""; l.style.transform = ""; });
  }

  if (focusReturn && lastFocused && document.contains(lastFocused)) {
    lastFocused.focus();
  }
}

function openMenu() {
  if (menuOpen) return;
  menuOpen = true;
  lastFocused = document.activeElement;
  burger.classList.add("open");
  burger.setAttribute("aria-expanded", "true");
  mobileMenu.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  if (menuTween) { menuTween.kill(); }

  mobileMenu.style.visibility = "visible";

  if (typeof gsap !== "undefined" && !reduceMotion) {
    menuTween = gsap.timeline();
    menuTween.to(menuBackdrop, { opacity: 1, pointerEvents: "auto", duration: 0.35, ease: "power2.out" })
      .set(mobileMenu, { clipPath: "inset(0 0 100% 0)" })
      .to(mobileMenu, { clipPath: "inset(0 0 0% 0)", duration: 0.55, ease: "power3.inOut" }, "-=0.15")
      .fromTo(menuLinks,
        { y: 30, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5, ease: "power3.out", stagger: 0.06 },
        "-=0.3");
  } else {
    menuBackdrop.style.opacity = 1;
    menuBackdrop.style.pointerEvents = "auto";
    mobileMenu.style.clipPath = "inset(0 0 0% 0)";
    menuLinks.forEach((l) => { l.style.opacity = 1; l.style.transform = "none"; });
  }

  const first = menuLinks[0];
  if (first) first.focus();
}

/* Abrir/fechar pelo botão */
burger.addEventListener("click", () => {
  if (menuOpen) closeMenu({ focusReturn: false });
  else openMenu();
});

/* Fechar ao clicar num link */
menuLinks.forEach((a) =>
  a.addEventListener("click", () => closeMenu())
);

/* Fechar ao clicar fora (backdrop) */
if (menuBackdrop) {
  menuBackdrop.addEventListener("click", () => closeMenu({ focusReturn: false }));
}

/* Fechar com ESC (teclado / desktop) */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuOpen) closeMenu({ focusReturn: false });
});

/* Foco contido dentro do menu (+ ciclo) */
mobileMenu.addEventListener("keydown", (e) => {
  if (e.key !== "Tab" || !menuOpen) return;
  const focusables = menuLinks.filter((l) => l.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

/* Fechar ao redimensionar para desktop */
window.addEventListener("resize", () => {
  if (window.innerWidth > 1024 && menuOpen) closeMenu({ focusReturn: false });
});

/* ------------------------------------------------------------
   Ano no footer
   ------------------------------------------------------------ */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
