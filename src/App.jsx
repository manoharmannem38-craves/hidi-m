import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import WomensCollection from "./components/WomensCollection.jsx";
import Editorial from "./components/Editorial.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <main className="site-shell">
      <Header />
      <Hero />
      <WomensCollection />
      <Editorial />
      <Footer />
    </main>
  );
}
