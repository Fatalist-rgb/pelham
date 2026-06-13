"use client";

import { useRef } from "react";
import { PRODUCTS } from "@/lib/data";
import { ArrowIcon } from "./icons";
import Reveal from "./Reveal";

export default function Products() {
  const track = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".prod");
    const step = card ? card.offsetWidth + 24 : 320;
    el.scrollBy({ left: dir * step * 1.5, behavior: "smooth" });
  };

  return (
    <section id="collection" className="collection">
      <Reveal variant="fade" className="collection__banner">
        <img src="/img/products-banner.jpg" alt="The Pelham field collection" loading="lazy" />
        <div className="collection__banner-text">
          <p className="eyebrow eyebrow--light">The Field Collection</p>
          <h2 className="collection__banner-title">Clothing &amp; accessories, made to last</h2>
          <a href="#collection" className="btn btn--light">Shop all</a>
        </div>
      </Reveal>

      <div className="collection__head">
        <Reveal variant="up">
          <p className="eyebrow">Featured</p>
          <h3 className="section-title">This season at Pelham</h3>
        </Reveal>
        <div className="slider-nav">
          <button onClick={() => scrollBy(-1)} aria-label="Previous">
            <ArrowIcon className="ic flip" />
          </button>
          <button onClick={() => scrollBy(1)} aria-label="Next">
            <ArrowIcon className="ic" />
          </button>
        </div>
      </div>

      <div className="collection__track" ref={track}>
        {PRODUCTS.map((p) => (
          <a key={p.name} href="#collection" className="prod">
            <div className="prod__media">
              <img src={p.image} alt={p.name} loading="lazy" />
            </div>
            <p className="prod__cat">{p.category}</p>
            <h4 className="prod__name">{p.name}</h4>
            <p className="prod__price">{p.price}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
