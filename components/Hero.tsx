"use client";

import { useEffect, useState } from "react";
import { BRAND } from "@/lib/data";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section id="top" className={`hero${loaded ? " is-loaded" : ""}`}>
      <div className="hero__media">
        {/* Background film. Replace /public/video/hero.mp4 to swap the footage. */}
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          poster="/img/hero.jpg"
          preload="auto"
          aria-label="Bespoke sporting guns being hand-finished"
        >
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero__grain" aria-hidden />
        <div className="hero__veil" aria-hidden />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">Bespoke gunmakers · Est. {BRAND.founded}</p>
        <h1 className="hero__title">
          <span className="line"><span>The finest expression</span></span>
          <span className="line"><span>of the <em>field</em>.</span></span>
        </h1>
        <p className="hero__sub">
          Handmade guns, country tailoring and unforgettable sporting days — from our
          gunrooms in London and Dallas.
        </p>
        <div className="hero__cta">
          <a href="#grounds" className="btn btn--light">Discover {BRAND.name}</a>
          <a href="#collection" className="btn btn--ghost-light">Shop the collection</a>
        </div>
      </div>

      <a href="#grounds" className="hero__scroll" aria-label="Scroll to discover">
        <span>Scroll</span>
        <span className="hero__scrollline" aria-hidden />
      </a>
    </section>
  );
}
