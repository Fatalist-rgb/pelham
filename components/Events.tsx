"use client";

import { useEffect, useRef, useState } from "react";
import { EVENTS } from "@/lib/data";
import { ArrowIcon } from "./icons";
import Reveal from "./Reveal";

export default function Events() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = EVENTS.length;
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    timer.current = window.setInterval(() => setActive((a) => (a + 1) % n), 6000);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [paused, n]);

  const go = (i: number) => setActive((i + n) % n);

  return (
    <section
      id="events"
      className="events"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="events__head">
        <Reveal variant="up">
          <p className="eyebrow eyebrow--light">In the diary</p>
          <h2 className="section-title section-title--light">Events &amp; Days</h2>
        </Reveal>
      </div>

      <div className="events__stage">
        {EVENTS.map((e, i) => (
          <article
            key={e.title}
            className={`event-slide${i === active ? " is-active" : ""}`}
            aria-hidden={i !== active}
          >
            <div className="event-slide__media">
              <img src={e.image} alt={e.title} loading={i === 0 ? "eager" : "lazy"} />
            </div>
            <div className="event-slide__body">
              <p className="event-slide__meta">
                {e.date} · {e.place}
              </p>
              <h3 className="event-slide__title">{e.title}</h3>
              <p className="event-slide__blurb">{e.blurb}</p>
              <a href="#contact" className="link-arrow link-arrow--light">
                Register interest
                <ArrowIcon className="link-arrow__ic" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="events__controls">
        <button onClick={() => go(active - 1)} aria-label="Previous event">
          <ArrowIcon className="ic flip" />
        </button>
        <div className="events__dots">
          {EVENTS.map((e, i) => (
            <button
              key={e.title}
              className={`dot${i === active ? " is-on" : ""}`}
              onClick={() => go(i)}
              aria-label={`Go to event ${i + 1}`}
            />
          ))}
        </div>
        <button onClick={() => go(active + 1)} aria-label="Next event">
          <ArrowIcon className="ic" />
        </button>
      </div>
    </section>
  );
}
