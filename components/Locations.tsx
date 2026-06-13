import { LOCATIONS } from "@/lib/data";
import Reveal from "./Reveal";
import { ArrowIcon } from "./icons";

export default function Locations() {
  return (
    <section id="locations" className="locations">
      <div className="section-head">
        <Reveal variant="up">
          <p className="eyebrow">Visit us</p>
          <h2 className="section-title">Locations</h2>
        </Reveal>
      </div>

      <div className="locations__grid">
        {LOCATIONS.map((l, i) => (
          <Reveal key={l.name} variant="up" delay={i * 90} className="loc-card" as="article">
            <div className="loc-card__media">
              <img src={l.image} alt={l.name} loading="lazy" />
            </div>
            <h3 className="loc-card__name">{l.name}</h3>
            <address className="loc-card__addr">
              {l.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <a href="#contact" className="link-arrow link-arrow--sm">
              Plan a visit
              <ArrowIcon className="link-arrow__ic" />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
