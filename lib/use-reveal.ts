// ===== lib/use-reveal.ts — animação "reveal on scroll" =====
// Portado de home.jsx/about.jsx (useReveal). Observa todos os elementos
// com a classe .reveal na página e adiciona .in quando entram na viewport.

"use client";

import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
