import { useEffect, useState } from "react";
import "./Header.css";
import hidiLogoLight from "../assets/hidi-logo-light.png";
import hidiLogoDark from "../assets/hidi-logo-dark.png";

const menuLinks = ["Women", "New Arrivals", "Collections", "Festive", "Occasion", "The HIDI World"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
        <div className="site-header__inner">
          <a href="#contact" className="site-header__contact eyebrow">Contact</a>

          <a href="#top" className="site-header__logo" aria-label="HIDI home">
            <img src={scrolled ? hidiLogoDark : hidiLogoLight} alt="HIDI" />
          </a>

          <div className="site-header__actions">
            <span className="eyebrow desktop-only">Bag</span>
            <span className="eyebrow desktop-only">Search</span>
            <button className="eyebrow menu-trigger" onClick={() => setOpen(true)} aria-label="Open menu">
              <span className="desktop-only">Menu</span><span className="mobile-only">☰</span>
            </button>
          </div>
        </div>
      </header>

      <div className={`menu-overlay ${open ? "menu-overlay--open" : ""}`} aria-hidden={!open}>
        <div className="menu-overlay__top">
          <img className="menu-overlay__logo" src={hidiLogoLight} alt="HIDI" />
          <button className="eyebrow menu-close" onClick={() => setOpen(false)}>Close</button>
        </div>
        <nav className="menu-overlay__nav">
          {menuLinks.map((link, i) => (
            <a key={link} href={link === "The HIDI World" ? "#world" : "#collection"} onClick={() => setOpen(false)} className="display menu-link" style={{ transitionDelay: `${i * 30}ms` }}>
              {link}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
