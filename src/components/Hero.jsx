import heroFrame from "../assets/hero-frame.jpg";
import "./Hero.css";

const HERO_VIDEO_SRC = "/videos/hidi-hero-film.mp4";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <video className="hero__media" src={HERO_VIDEO_SRC} poster={heroFrame} autoPlay loop muted playsInline onError={(e) => { e.currentTarget.style.display = "none"; }} />
      <img className="hero__fallback ken-burns" src={heroFrame} alt="HIDI campaign" />
      <div className="hero__overlay" />
    </section>
  );
}
