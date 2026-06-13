"use client";

import { useEffect } from "react";

// One global engine that drives every [data-reveal] element. Uses rect polling
// (scroll + resize + a low-frequency interval) instead of IntersectionObserver,
// which the in-app preview renderer does not fire reliably.
export default function ScrollFx() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
      return;
    }

    let raf = 0;
    let id = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)");
      nodes.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.88 && r.bottom > 0) el.classList.add("is-in");
      });
      // Once everything has surfaced, drop the safety-net timer.
      if (id && document.querySelector("[data-reveal]:not(.is-in)") === null) {
        window.clearInterval(id);
        id = 0;
      }
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Safety net for the throttled preview renderer.
    id = window.setInterval(tick, 250);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.clearInterval(id);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
