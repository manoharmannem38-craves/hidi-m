import "./Footer.css";
import hidiWordmarkLight from "../assets/hidi-wordmark-light.png";

const columns = [
  { title: "Shop", links: ["Women", "New Arrivals", "Collections", "Festive", "Occasion"] },
  { title: "About", links: ["Our Story", "HIDI World", "Journal", "Contact"] },
  { title: "Help", links: ["Shipping", "Returns", "Size Guide", "FAQ"] },
  { title: "Follow", links: ["Instagram", "Facebook", "Pinterest", "Newsletter"] },
];

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer__inner">
        <img className="footer__logo" src={hidiWordmarkLight} alt="HIDI — Wear the Feeling" />
        <p className="footer__tagline">Clothing for every moment.</p>
        <div className="footer__grid">
          {columns.map((col) => <div key={col.title}><p className="eyebrow footer__heading">{col.title}</p><ul>{col.links.map((link) => <li key={link}><a href="#collection">{link}</a></li>)}</ul></div>)}
          <div><p className="eyebrow footer__heading">Stay in the HIDI world</p><form className="footer__form" onSubmit={(e) => e.preventDefault()}><input type="email" required placeholder="Your email address" aria-label="Your email address" /><button type="submit" aria-label="Subscribe">→</button></form></div>
        </div>
        <div className="footer__bottom"><p className="eyebrow">© 2026 HIDI</p><div>{["Privacy", "Terms", "Shipping & Returns"].map((l) => <a key={l} href="#top" className="eyebrow">{l}</a>)}</div></div>
      </div>
    </footer>
  );
}
