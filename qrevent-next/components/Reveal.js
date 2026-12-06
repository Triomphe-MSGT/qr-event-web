"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fait apparaître en douceur les blocs du contenu quand ils entrent à l'écran.
const SELECTOR = [
  ".section-head", ".split__text", ".split__visual", ".fact", ".step", ".feature-tile",
  ".cat-card", ".option-card", ".pricing__card", ".faq__item", ".contact-card",
  ".quote-band__text", ".org-band__visual", ".cta-band__inner", ".dash", ".city-list",
  ".section .h2", ".faq-group__title",
].join(",");

export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll(`main :is(${SELECTOR})`)).filter(
      (el) => !el.parentElement.closest("[data-reveal]")
    );

    // Décalage progressif pour les éléments frères (cartes, étapes…)
    els.forEach((el) => {
      const siblings = Array.from(el.parentElement.children).filter((c) => els.includes(c));
      const i = siblings.indexOf(el);
      el.style.setProperty("--reveal-delay", `${Math.min(i, 6) * 90}ms`);
      el.setAttribute("data-reveal", "");
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
