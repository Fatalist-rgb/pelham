import type { Feature as F } from "@/lib/data";
import Reveal from "./Reveal";
import { ArrowIcon } from "./icons";

export default function Feature({ data, index }: { data: F; index: number }) {
  return (
    <section id={data.id} className={`feature${data.flipped ? " feature--flip" : ""}`}>
      <Reveal variant="scale" className="feature__media">
        <img src={data.image} alt={data.alt} loading="lazy" />
        <span className="feature__index" aria-hidden>
          {String(index + 1).padStart(2, "0")}
        </span>
      </Reveal>

      <div className="feature__col">
        <Reveal variant="up" className="feature__text">
          {data.tag && <p className="eyebrow stagger">{data.tag}</p>}
          <h2 className="feature__title stagger">{data.title}</h2>
          <p className="feature__body stagger">{data.body}</p>
          <a href={data.ctaHref} className="link-arrow stagger">
            {data.cta}
            <ArrowIcon className="link-arrow__ic" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
