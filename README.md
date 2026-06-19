# 🃏 Tarea 1 — Galería de Cartas React

Galería de cartas con estética **cyberpunk** desarrollada en React + Vite.

## 🚀 Cómo correr el proyecto

```bash
npm install
npm run dev
```

Abrir en el navegador: `http://localhost:5173`

## 📁 Archivos

```
src/
├── App.jsx     ← componente Carta + App con .map()
├── App.css     ← estilos cyberpunk
└── main.jsx    ← entrada React
```

## ✅ Requisitos

| # | Requisito |
|---|-----------|
| 1 | Carta usa props: nombre, tipo, poder, emoji |
| 2 | Las 6 cartas salen de `.map()` |
| 3 | Cada carta tiene `key` única |
| 4 | Badge LEGENDARIA si poder > 80 |
| 5 | Botón muestra `alert` con el nombre |
| 6 | Sin errores en consola |
| ⭐ | Botón ❤ con `useState` por carta |

## 🃏 Cartas

| Emoji | Nombre | Tipo | Poder | Rareza |
|-------|--------|------|-------|--------|
| 🐉 | Dragón | Fuego | 95 | ⚡ LEGENDARIA |
| 🧙 | Mago | Magia | 70 | Normal |
| 🐱 | Gato | Normal | 30 | Normal |
| 🗿 | Golem | Tierra | 88 | ⚡ LEGENDARIA |
| 🧜 | Sirena | Agua | 60 | Normal |
| 🔥 | Fénix | Fuego | 99 | ⚡ LEGENDARIA |
