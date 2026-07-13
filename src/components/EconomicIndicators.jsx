import axios from "axios";
import { useEffect, useState } from "react";

const indicatorKeys = ["uf", "utm", "dolar", "euro"];

function formatValue(indicator) {
  if (!indicator) {
    return "Sin dato";
  }

  return new Intl.NumberFormat("es-CL", {
    style: indicator.unidad_medida === "Pesos" ? "currency" : "decimal",
    currency: "CLP",
    maximumFractionDigits: 2
  }).format(indicator.valor);
}

function EconomicIndicators() {
  const [indicators, setIndicators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarIndicadores() {
      try {
        setLoading(true);
        setError("");
        const response = await axios.get("https://mindicador.cl/api");
        const data = response.data;
        const selectedIndicators = indicatorKeys.map((key) => data[key]).filter(Boolean);
        setIndicators(selectedIndicators);
      } catch (err) {
        setError("No se pudieron cargar los indicadores económicos.");
      } finally {
        setLoading(false);
      }
    }

    cargarIndicadores();
  }, []);

  return (
    <article className="data-card">
      <h3>Indicadores económicos de Chile</h3>
      {loading && <p>Cargando indicadores...</p>}
      {error && <p className="error" aria-live="polite">{error}</p>}
      {!loading && !error && (
        <div className="indicator-grid">
          {indicators.map((indicator) => (
            <div className="indicator-item" key={indicator.codigo}>
              <p className="indicator-name">{indicator.nombre}</p>
              <strong>{formatValue(indicator)}</strong>
              <span>{indicator.unidad_medida}</span>
              {indicator.fecha && (
                <small>{new Date(indicator.fecha).toLocaleDateString("es-CL")}</small>
              )}
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

export default EconomicIndicators;
