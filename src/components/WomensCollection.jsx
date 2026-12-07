import { useCallback, useEffect, useRef, useState } from "react";
import look01 from "../assets/look-01.jpg";
import look02 from "../assets/look-02.jpg";
import look03 from "../assets/look-03.jpg";
import look04 from "../assets/look-04.jpg";
import look05 from "../assets/look-05.jpg";
import look06 from "../assets/look-06.jpg";
import "./WomensCollection.css";

const looks = [
  { number: "01", name: "Rose Anarkali", heading: ["The HIDI", "Woman"], copy: "Hand-embroidered georgette in muted rose, cut for movement and quiet ceremony.", image: look01 },
  { number: "02", name: "Burgundy Suit", heading: ["Heritage", "in motion"], copy: "A deep burgundy silk suit with zari borders — tailored for evenings that run long.", image: look02 },
  { number: "03", name: "Ivory Saree", heading: ["Woven", "by hand"], copy: "Featherweight ivory tussar, finished with a gold tissue pallu and soft drape.", image: look03 },
  { number: "04", name: "Festive Lehenga", heading: ["Light", "and ritual"], copy: "Layered blush tulle with mirrored thread work, made to catch the last of the sun.", image: look04 },
  { number: "05", name: "Contemporary Kurta", heading: ["Every", "ordinary day"], copy: "Chikankari on cotton mul — the piece that carries you from morning to dusk.", image: look05 },
  { number: "06", name: "Wedding Collection", heading: ["For the", "long night"], copy: "Velvet and gold dabka, an heirloom silhouette built for the moment you are seen.", image: look06 },
];

export default function WomensCollection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const touchStart = useRef(null);
  const go = useCallback((dir) => { setDirection(dir); setIndex((i) => (i + dir + looks.length) % looks.length); }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const look = looks[index];
  const secondary = looks[(index + 1) % looks.length];

  return (
    <section id="collection" className="collection" onTouchStart={(e) => { touchStart.current = e.touches[0]?.clientX ?? null; }} onTouchEnd={(e) => { if (touchStart.current === null) return; const delta = e.changedTouches[0]?.clientX - touchStart.current; if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1); touchStart.current = null; }}>
      <div className="collection__inner">
        <p className="eyebrow collection__eyebrow">Women's Collection</p>
        <div className="collection__grid">
          <div className="collection__copy">
            <div key={index} className="reveal-up">
              <h2 className="display collection__heading">{look.heading.map((line) => <span key={line}>{line}</span>)}</h2>
              <p className="collection__description">{look.copy}</p>
              <p className="eyebrow collection__look">Look {look.number} — {look.name}</p>
            </div>
          </div>
          <div className="collection__primary">
            <div className="collection__image-wrap">
              {looks.map((item, i) => <img key={item.number} src={item.image} alt={item.name} className="collection__image" style={{ opacity: i === index ? 1 : 0, transform: i === index ? "translateX(0) scale(1)" : `translateX(${direction === 1 ? "-8%" : "8%"}) scale(1.06)` }} />)}
            </div>
          </div>
          <div className="collection__secondary"><div className="collection__secondary-wrap"><img key={secondary.number} src={secondary.image} alt={secondary.name} className="collection__secondary-image reveal-up" /></div></div>
        </div>
        <div className="hairline collection__controls">
          <button onClick={() => go(-1)} className="eyebrow collection__button">← Prev</button>
          <span className="eyebrow collection__count">{look.number} / {String(looks.length).padStart(2, "0")}</span>
          <button onClick={() => go(1)} className="eyebrow collection__button">Next →</button>
        </div>
      </div>
    </section>
  );
}
