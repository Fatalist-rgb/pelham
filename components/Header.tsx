"use client";

import { useCallback, useEffect, useState } from "react";
import { BRAND, NAV } from "@/lib/data";
import { Crest, Wordmark } from "./Logo";
import {
  AccountIcon,
  CartIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "./icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const threshold = window.innerHeight * 0.82;
      setSolid(y > threshold);
      // smart hide once past the hero, only when the menu is closed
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

  // body scroll lock + Esc to close while the drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = useCallback((href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) {
      // let the drawer begin closing first
      window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    }
  }, []);

  return (
    <>
      <header
        className={`hdr${solid ? " hdr--solid" : ""}${hidden ? " hdr--hidden" : ""}${open ? " hdr--menu" : ""}`}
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

      {/* Drawer */}
      <div className={`drawer${open ? " drawer--open" : ""}`} aria-hidden={!open}>
        <button className="drawer__scrim" onClick={() => setOpen(false)} aria-label="Close menu" tabIndex={-1} />
        <div className="drawer__panel" role="dialog" aria-modal="true" aria-label="Main menu">
          <div className="drawer__top">
            <span className="drawer__brand"><Crest className="drawer__crest" /> {BRAND.name}</span>
            <button className="drawer__close" onClick={() => setOpen(false)} aria-label="Close menu">
              <CloseIcon className="ic" />
            </button>
          </div>

          <nav className="drawer__nav" aria-label="Primary">
            {NAV.map((n, i) => (
              <a
                key={n.href}
                href={n.href}
                className="drawer__link"
                style={{ transitionDelay: `${0.12 + i * 0.05}s` }}
                onClick={(e) => {
                  e.preventDefault();
                  go(n.href);
                }}
              >
                <span className="drawer__num">{String(i + 1).padStart(2, "0")}</span>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="drawer__foot">
            <div>
              <p className="eyebrow">Enquiries</p>
              <a href={`mailto:${BRAND.email}`} className="drawer__contact">{BRAND.email}</a>
              <a href={`tel:${BRAND.phone.replace(/[^+\d]/g, "")}`} className="drawer__contact">{BRAND.phone}</a>
            </div>
            <div className="drawer__social">
              <a href="#" aria-label="Facebook"><FacebookIcon className="ic" /></a>
              <a href="#" aria-label="Instagram"><InstagramIcon className="ic" /></a>
              <a href="#" aria-label="LinkedIn"><LinkedInIcon className="ic" /></a>
              <a href="#" aria-label="YouTube"><YouTubeIcon className="ic" /></a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
