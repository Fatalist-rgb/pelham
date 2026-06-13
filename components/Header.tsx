"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { BRAND, MENU } from "@/lib/data";
import { Crest, Wordmark } from "./Logo";
import {
  AccountIcon,
  CartIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
} from "./icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  const groupedIndex = useMemo(() => MENU.findIndex((c) => c.groups), []);
  const [active, setActive] = useState(groupedIndex < 0 ? 0 : groupedIndex);
  const activeCat = MENU[active];

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const threshold = window.innerHeight * 0.82;
      setSolid(y > threshold);
      if (!open) {
        if (y > threshold + 120 && y > last + 6) setHidden(true);
        else if (y < last - 6) setHidden(false);
      }
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  const go = useCallback((href: string) => {
    setOpen(false);
    if (!href || href === "#") return;
    const el = document.querySelector(href);
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 140);
  }, []);

  return (
    <>
      <header
        className={`hdr${solid ? " hdr--solid" : ""}${hidden ? " hdr--hidden" : ""}`}
      >
        <div className="hdr__inner">
          <button className="hdr__menu" onClick={() => setOpen(true)} aria-label="Open menu">
            <MenuIcon className="ic" />
            <span>Menu</span>
          </button>

          <a
            href="#top"
            className="hdr__logo"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label={`${BRAND.name} — home`}
          >
            <Crest className="hdr__crest" />
            <Wordmark className="hdr__word" />
          </a>

          <nav className="hdr__icons" aria-label="Utilities">
            <button aria-label="Search"><SearchIcon className="ic" /></button>
            <button aria-label="Account"><AccountIcon className="ic" /></button>
            <button aria-label="Basket" className="hdr__cart">
              <CartIcon className="ic" />
              <span className="hdr__count">0</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Full-screen mega-menu */}
      <div className={`mega${open ? " mega--open" : ""}`} aria-hidden={!open}>
        <button className="mega__close" onClick={close} aria-label="Close menu">
          <CloseIcon className="ic" />
          <span>Close</span>
        </button>

        <div className="mega__sheet" role="dialog" aria-modal="true" aria-label="Main menu">
          <div className="mega__nav">
            <ul className="mega__cats">
              {MENU.map((c, i) => (
                <li
                  key={c.label}
                  className={`mega__cat${i === active ? " is-active" : ""}${c.groups ? " has-sub" : ""}`}
                  onMouseEnter={() => c.groups && setActive(i)}
                  style={{ transitionDelay: `${0.16 + i * 0.035}s` }}
                >
                  <a
                    href={c.href}
                    className="mega__catlink"
                    onClick={(e) => {
                      e.preventDefault();
                      go(c.href);
                    }}
                  >
                    {c.label}
                  </a>

                  {/* Mobile-only inline sub-groups */}
                  {c.groups && (
                    <div className="mega__inline">
                      {c.groups.map((g) => (
                        <div key={g.heading} className="mega__group">
                          <p className="mega__gh">{g.heading}</p>
                          {g.items.map((it) => (
                            <a key={it} href="#" className="mega__sub" onClick={(e) => { e.preventDefault(); close(); }}>
                              {it}
                            </a>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* Desktop sub-column panel for the active category */}
            <div className="mega__panel" key={active}>
              {activeCat?.groups?.map((g) => (
                <div key={g.heading} className="mega__group">
                  <p className="mega__gh">{g.heading}</p>
                  {g.items.map((it) => (
                    <a key={it} href="#" className="mega__sub" onClick={(e) => { e.preventDefault(); close(); }}>
                      {it}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <aside className="mega__brand">
            <div className="mega__brandtop">
              <Crest className="mega__crest" />
              <Wordmark className="mega__word" />
            </div>
            <div className="mega__media">
              <video
                className="mega__video"
                autoPlay
                muted
                loop
                playsInline
                poster="/img/hero.jpg"
                preload="auto"
                aria-hidden
              >
                <source src="/video/hero.mp4" type="video/mp4" />
              </video>
              <div className="mega__veil" aria-hidden />
              <p className="mega__tag">
                The finest expression of the <em>field</em>.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
