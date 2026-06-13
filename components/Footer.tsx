import { BRAND, LOCATIONS, NAV } from "@/lib/data";
import { Crest } from "./Logo";
import SubscribeForm from "./SubscribeForm";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "./icons";

const YEAR = 2026;

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <Crest className="footer__crest" />
          <p className="footer__tagline">{BRAND.tagline}</p>
          <div className="footer__social">
            <a href="#" aria-label="Facebook"><FacebookIcon className="ic" /></a>
            <a href="#" aria-label="Instagram"><InstagramIcon className="ic" /></a>
            <a href="#" aria-label="LinkedIn"><LinkedInIcon className="ic" /></a>
            <a href="#" aria-label="YouTube"><YouTubeIcon className="ic" /></a>
          </div>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <p className="footer__h">Visit</p>
            {LOCATIONS.map((l) => (
              <a key={l.name} href="#locations" className="footer__link">{l.name}</a>
            ))}
          </div>

          <div className="footer__col">
            <p className="footer__h">Explore</p>
            {NAV.filter((n) => n.label !== "Contact").map((n) => (
              <a key={n.href} href={n.href} className="footer__link">{n.label}</a>
            ))}
          </div>

          <div className="footer__col">
            <p className="footer__h">Company</p>
            <a href="#" className="footer__link">Careers</a>
            <a href="#" className="footer__link">Delivery &amp; Returns</a>
            <a href="#" className="footer__link">Legal &amp; Privacy</a>
            <a href="#" className="footer__link">Site Map</a>
          </div>

          <div className="footer__col footer__col--news">
            <p className="footer__h">The Pelham Journal</p>
            <p className="footer__news-copy">
              News from the gunroom, the grounds and the field — a few times a year.
            </p>
            <SubscribeForm />
          </div>
        </div>
      </div>

      <div className="footer__word" aria-hidden>{BRAND.name.toUpperCase()}</div>

      <div className="footer__bar">
        <p>© {YEAR} {BRAND.name}. All rights reserved.</p>
        <p>A heritage British gunmaker · London &amp; Dallas</p>
        <p>Designed &amp; built by Paliy</p>
      </div>
    </footer>
  );
}
