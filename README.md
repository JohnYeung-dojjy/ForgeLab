# Apera 3D Scene Editor

This repository contains a simple full-stack prototype that pairs a Flask backend with a React + TypeScript frontend. Users can add primitive 3D assets to a scene, select them in the canvas, and manipulate their `x`, `y`, and `z` coordinates via sliders in a contextual control panel.

## Project Layout

- `backend/` — Flask application that exposes REST endpoints for the asset library and the initial scene state.
- `frontend/` — Vite-powered React + TypeScript client that renders the interactive 3D canvas with Three.js (via `@react-three/fiber`).

## Prerequisites

- Python 3.10+
- Node.js 18+ and npm

## Backend Setup (uv)

```bash
cd backend
uv venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
uv sync
uv run python app.py
```

The Flask dev server starts on `http://localhost:5001`. If you prefer to skip activating the virtual environment, replace the last command with `uv run --python python app.py`.

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Vite serves the frontend on `http://localhost:5173`. A dev proxy defined in `vite.config.ts` forwards `/api/*` requests to the Flask service, so the app works locally without additional configuration.

## Key Features

- Browse the built-in asset library (cube, sphere, cone) and drop new instances into the scene.
- Click an object in the canvas to highlight it and open its position controls.
- Adjust `x`, `y`, and `z` coordinates with range sliders; changes are applied immediately to the 3D object.
- Orbit around the scene using mouse drag (via `OrbitControls`), with soft contact shadows for depth cues.

Future enhancements (out of scope for this iteration) include asset uploads, scene persistence, and more advanced transformation controls (rotation, scaling).
