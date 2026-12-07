import editorial01 from "../assets/editorial-01.jpg";
import editorial02 from "../assets/editorial-02.jpg";
import look03 from "../assets/look-03.jpg";
import "./Editorial.css";

const moments = ["Everyday", "Family", "Festival", "Occasion"];

export default function Editorial() {
  return (
    <section id="world" className="editorial">
      <div className="editorial__side" />
      <div className="editorial__inner">
        <div className="editorial__copy">
          <p className="eyebrow editorial__eyebrow">The HIDI World</p>
          <h2 className="display editorial__heading"><span>One wardrobe.</span><span>Many moments.</span></h2>
          <p className="editorial__description">Wherever the day takes you, wear something that feels like you.</p>
          <ul className="editorial__moments">{moments.map((m) => <li key={m} className="hairline"><span className="eyebrow">{m}</span></li>)}</ul>
        </div>
        <div className="editorial__images">
          <div className="editorial__main"><img src={editorial01} alt="HIDI editorial" loading="lazy" /></div>
          <div className="editorial__detail"><img src={editorial02} alt="HIDI fabric detail" loading="lazy" /></div>
          <div className="editorial__look"><img src={look03} alt="HIDI ivory saree" loading="lazy" /></div>
        </div>
      </div>
      <div className="editorial__vertical eyebrow">Everyday · Family · Festival · Occasion</div>
    </section>
  );
}
