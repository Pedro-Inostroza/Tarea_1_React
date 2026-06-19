import { useState } from "react";

// Utilidad: color de la barra de poder
function barColor(poder) {
  if (poder >= 90) return "linear-gradient(90deg, #FF2200, #FFD700)";
  if (poder >= 75) return "linear-gradient(90deg, #FF6B00, #FFD700)";
  return "linear-gradient(90deg, #FF6B00, #FF2200)";
}

// Componente Carta — recibe props: nombre, tipo, poder, emoji
function Carta({ nombre, tipo, poder, emoji }) {
  const [likes, setLikes] = useState(0);

  const legendaria = poder > 80;

  return (
    <div className={`card ${legendaria ? "legendary" : ""}`}>
      <div className="corner-bl"></div>

      <span className="card-emoji">{emoji}</span>

      {/* TODO 3: etiqueta si poder > 80 */}
      {legendaria
        ? <span className="badge leg">⚡ LEGENDARIA</span>
        : <span className="badge nor">◈ NORMAL</span>
      }

      <div className="card-name">{nombre}</div>

      <div className="card-meta">
        TIPO: <span className="tipo-val">{tipo}</span>
      </div>

      <div className="power-row">
        <span className="power-label">PWR</span>
        <div className="power-track">
          <div
            className="power-fill"
            style={{
              width: poder + "%",
              background: barColor(poder),
            }}
          />
        </div>
        <span
          className="power-num"
          style={{ color: poder >= 80 ? "#FFD700" : "#FF6B00" }}
        >
          {poder}
        </span>
      </div>

      {/* TODO 4: botón con alert */}
      <button
        className="btn-ver"
        onClick={() => alert("Elegiste: " + nombre)}
      >
        ▶ Ver carta
      </button>

      {/* Desafío opcional: useState para likes */}
      <button
        className={`btn-like ${likes > 0 ? "active" : ""}`}
        onClick={() => setLikes(likes + 1)}
      >
        ❤ {likes} {likes === 1 ? "like" : "likes"}
      </button>
    </div>
  );
}

export default Carta;
