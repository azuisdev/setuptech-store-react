import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Products from "./components/Products.jsx";
import EconomicIndicators from "./components/EconomicIndicators.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import VisitLog from "./components/VisitLog.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("tema-oscuro", darkMode);
  }, [darkMode]);

  return (
    <>
      <Header darkMode={darkMode} onToggleTheme={() => setDarkMode(!darkMode)} />
      <main>
        <Hero />
        <section id="categorias" className="section">
          <div className="section-header">
            <p className="section-kicker">Categorías</p>
            <h2>Elige según el setup que necesitas</h2>
            <p>
              Organizamos los productos para que encuentres rápidamente lo que
              necesitas según tu objetivo.
            </p>
          </div>

          <div className="category-grid">
            <article className="category-card">
              <span className="category-icon" aria-hidden="true">🎓</span>
              <h3>Setup de estudio</h3>
              <p>Equipos y accesorios para clases, trabajos y productividad académica.</p>
              <a href="#productos" className="btn-card">Ver productos</a>
            </article>
            <article className="category-card">
              <span className="category-icon" aria-hidden="true">💼</span>
              <h3>Setup de trabajo</h3>
              <p>Productos para mejorar la comodidad y eficiencia durante la jornada.</p>
              <a href="#productos" className="btn-card">Ver productos</a>
            </article>
            <article className="category-card">
              <span className="category-icon" aria-hidden="true">🎮</span>
              <h3>Setup gamer</h3>
              <p>Periféricos, monitores y accesorios para jugar con una mejor experiencia.</p>
              <a href="#productos" className="btn-card">Ver productos</a>
            </article>
          </div>
        </section>

        <Products />

        <section id="datos" className="section dashboard-section">
          <div className="section-header">
            <p className="section-kicker">Datos en vivo</p>
            <h2>Información útil para comprar desde Iquique</h2>
            <p>Clima actual e indicadores económicos consultados desde APIs públicas.</p>
          </div>
          <div className="info-grid">
            <WeatherCard />
            <EconomicIndicators />
          </div>
        </section>

        <VisitLog />
      </main>
      <Footer />
    </>
  );
}

export default App;
