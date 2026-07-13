import { useEffect, useState } from "react";

const IQUIQUE_LAT = -20.2133;
const IQUIQUE_LON = -70.1524;

function WeatherCard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarClima() {
      try {
        setLoading(true);
        setError("");
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${IQUIQUE_LAT}&longitude=${IQUIQUE_LON}&current_weather=true&timezone=America%2FSantiago`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("No se pudo obtener el clima de Iquique.");
        }

        const data = await response.json();
        setWeather(data.current_weather);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    cargarClima();
  }, []);

  return (
    <article className="data-card">
      <h3>Clima actual en Iquique</h3>
      {loading && <p>Cargando clima...</p>}
      {error && <p className="error" aria-live="polite">{error}</p>}
      {!loading && !error && weather && (
        <div className="data-list">
          <p><strong>Temperatura:</strong> {weather.temperature} °C</p>
          <p><strong>Viento:</strong> {weather.windspeed} km/h</p>
          <p><strong>Actualización:</strong> {new Date(weather.time).toLocaleString("es-CL")}</p>
        </div>
      )}
    </article>
  );
}

export default WeatherCard;
