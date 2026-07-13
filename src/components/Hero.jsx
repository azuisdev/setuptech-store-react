import { useEffect, useState } from "react";
import setupGamerImg from "../../img/setup-gamer.jpg";

function obtenerSaludoPorHora() {
  const horaActual = new Date().getHours();

  if (horaActual >= 6 && horaActual < 12) {
    return "Buenos días, bienvenido a SetupTech Store";
  }

  if (horaActual >= 12 && horaActual < 20) {
    return "Buenas tardes, bienvenido a SetupTech Store";
  }

  return "Buenas noches, bienvenido a SetupTech Store";
}

function Hero() {
  const [saludo, setSaludo] = useState("");

  useEffect(() => {
    setSaludo(obtenerSaludoPorHora());
  }, []);

  return (
    <section id="inicio" className="hero">
      <div className="hero-content">
        <p className="mensaje-bienvenida">{saludo}</p>
        <p className="tagline">Tecnología para estudiar, trabajar y jugar</p>
        <h1>Arma tu setup gamer ideal</h1>
        <p className="hero-description">
          En SetupTech Store encontrarás notebooks gamer, periféricos, monitores,
          audífonos y accesorios para crear un espacio moderno, cómodo y funcional.
        </p>

        <div className="hero-actions">
          <a href="#productos" className="btn btn-primary">Ver productos</a>
          <a href="#bitacora" className="btn btn-secondary">Dejar visita</a>
        </div>
      </div>

      <div className="hero-image">
        <img
          src={setupGamerImg}
          alt="Persona jugando en un computador gamer con iluminación RGB"
        />
      </div>
    </section>
  );
}

export default Hero;
