# Chibi Weather 🌤️

An Animal Crossing-style weather app built with Nuxt 4 and Vue 3.5. Search any city and watch the scene change based on real weather conditions.

## Live Demo

[chibi-weather.vercel.app](https://chibi-weather.vercel.app)

## Features

- Real-time weather from Open-Meteo API (no API key required)
- Dynamic illustrated scenes that change with weather: sunny, cloudy, rainy, snowy, night, windy
- City search with geocoding and disambiguation dropdown (no more wrong Tokyo!)
- Animated particles: rain drops, snowflakes, stars, sun rays
- Animal Crossing-style illustrations generated with AI

## Tech Stack

- **Framework:** Nuxt 4 (App Router)
- **Language:** TypeScript + Vue 3.5
- **Styling:** Tailwind CSS 4
- **API:** Open-Meteo (weather) + Open-Meteo Geocoding
- **Illustrations:** AI-generated (NanoBanana)
- **Deploy:** Vercel

## Getting Started

```bash
git clone https://github.com/DavidESotoV/chibi-weather
cd chibi-weather
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) — no API key needed.

## Architecture

- `/server/api/weather.get.ts` — Weather data from Open-Meteo, supports lat/lon or city name
- `/server/api/geocoding.get.ts` — City search with multiple results for disambiguation
- `/components/CitySearch.vue` — Search input with debounced autocomplete dropdown
- `/components/WeatherParticles.vue` — Animated rain, snow, stars, sun rays
- `/components/WeatherCard.vue` — Stat cards (feels like, humidity, wind)
- `/public/scenes/` — AI-generated