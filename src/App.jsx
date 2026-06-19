import { useState } from "react"
import "./App.css"

// ── Datos de las cartas ──────────────────────
const cartas = [
  { id: 1, nombre: "Dragón", tipo: "Fuego",  poder: 95, emoji: "🐉" },
  { id: 2, nombre: "Mago",   tipo: "Magia",  poder: 70, emoji: "🧙" },
  { id: 3, nombre: "Gato",   tipo: "Normal", poder: 30, emoji: "🐱" },
  { id: 4, nombre: "Golem",  tipo: "Tierra", poder: 88, emoji: "🗿" },
  { id: 5, nombre: "Sirena", tipo: "Agua",   poder: 60, emoji: "🧜" },
  { id: 6, nombre: "Fénix",  tipo: "Fuego",  poder: 99, emoji: "🔥" },
]

// ── Componente Carta ─────────────────────────
function Carta({ nombre, tipo, poder, emoji }) {

  // Desafío opcional: useState para contar likes
  const [likes, setLikes] = useState(0)

  return (
    <div className={`carta ${poder > 80 ? "legendaria" : ""}`}>

      <span className="carta-emoji">{emoji}</span>

      {/* TODO 3: etiqueta LEGENDARIA si poder > 80 */}
      {poder > 80 && (
        <span className="badge-legendaria">⚡ LEGENDARIA</span>
      )}

      <h3 className="carta-nombre">{nombre}</h3>
      <p className="carta-tipo">TIPO: <span>{tipo}</span></p>

      <div className="barra-row">
        <span className="barra-label">PWR</span>
        <div className="barra-track">
          <div
            className="barra-fill"
            style={{ width: poder + "%" }}
          />
        </div>
        <span className="barra-num">{poder}</span>
      </div>

      {/* TODO 4: botón con alert que muestra el nombre */}
      <button
        className="btn-ver"
        onClick={() => alert("Elegiste: " + nombre)}
      >
        ▶ Ver carta
      </button>

      {/* Desafío: botón de likes con useState */}
      <button
        className={`btn-like ${likes > 0 ? "activo" : ""}`}
        onClick={() => setLikes(likes + 1)}
      >
        ❤ {likes} {likes === 1 ? "like" : "likes"}
      </button>

    </div>
  )
}

// ── Componente App ───────────────────────────
function App() {
  return (
    <div className="app">

      <header>
        <span className="header-label">Tarea 1 · React</span>
        <h1>🃏 Galería de <span>Cartas</span></h1>
        <p className="header-sub">// {cartas.length} unidades cargadas · Sistema activo</p>
        <div className="divisor"><span>◆</span></div>
      </header>

      {/* TODO 2: recorre "cartas" con .map() — key única = c.id */}
      <div className="grid">
        {cartas.map((c) => (
          <Carta
            key={c.id}
            nombre={c.nombre}
            tipo={c.tipo}
            poder={c.poder}
            emoji={c.emoji}
          />
        ))}
      </div>

      <footer>// SISTEMA v1.0 · TODAS LAS CARTAS CARGADAS</footer>

    </div>
  )
}

export default App
