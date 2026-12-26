# AgriAdvisor

Smart agriculture web application for crop recommendations, yield forecasting, fertilizer planning, live weather updates, and agronomy guidance — no login required.

## Features

- **Crop Recommendation** — Suggests suitable crops based on soil NPK, pH, temperature, rainfall, and moisture.
- **Yield Prediction** — Estimates expected harvest output (`kg/ha`) with trend tracking on the dashboard.
- **Fertilizer Plan** — Recommends targeted NPK dosages and pH corrections.
- **Prediction Results & History** — Interactive NPK balance chart, field health checks, search, filters, export, and print support.
- **Weather Updates & Radar Map** — Live weather and 7-day forecasts powered by [Open-Meteo](https://open-meteo.com/) plus interactive radar layers via [Windy](https://www.windy.com/).
- **AI Farming Assistant** — Built-in agronomy chat linked to your saved soil predictions and farm location.
- **Smart Tips & Multilingual UI** — Searchable farming tips and support for 22 languages with light/dark theme toggle.

## Tech Stack

- React, TypeScript, Vite
- Tailwind CSS, shadcn/ui, Recharts
- i18next, React Router
- Open-Meteo API & Windy Embed

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build

```bash
npm run build
npm run preview
```

## Notes

- Predictions, profile details, and uploaded avatars are saved locally in your browser (`localStorage`).
- No account or login setup is needed to use the app.
