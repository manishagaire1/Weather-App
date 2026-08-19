# Skyline Weather

A modern, responsive weather dashboard built with React and Vite. Search any city
in the world, or use your current location, to see real-time conditions, an hourly
forecast, a 7-day outlook, and trend charts — all backed by live data, no mock
weather in sight.

## Features

- **Live search** for any city, town, or country, powered by geocoding (not a
  static list)
- **"Use My Location"** button that requests browser geolocation only when clicked
- **Current conditions**: temperature, feels-like, condition, high/low, last
  updated time
- **Detail cards**: humidity, wind speed & direction, pressure, visibility, UV
  index, cloud cover, precipitation chance, sunrise, sunset
- **24-hour forecast** in a horizontally scrollable strip
- **7-day forecast** with daily highs/lows and rain chance
- **Temperature trend & precipitation charts** (Recharts)
- **Recent searches** and **favorite locations**, saved to `localStorage`
- **Dark / light mode**, remembered across sessions
- **°C / °F toggle**, applied consistently across every value on the page
- **Weather-aware visuals** — the hero card's gradient shifts with the current
  condition (sunny, cloudy, rainy, snowy, stormy, night)
- Skeleton loading states and friendly, human error messages (never raw API errors)
- Mobile-first responsive layout, keyboard-navigable search, and visible focus states

## Technologies Used

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- [Recharts](https://recharts.org/) for the trend charts
- [Lucide React](https://lucide.dev/) for icons
- Native `fetch` for all HTTP requests
- `localStorage` for persistence (theme, unit, recents, favorites)

## API

Weather and location data come from two free, key-less APIs:

| Purpose | Provider |
|---|---|
| Weather forecast (current, hourly, daily) | [Open-Meteo Forecast API](https://open-meteo.com/) |
| Forward geocoding (city name → coordinates) | [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) |
| Reverse geocoding (coordinates → city name) | [BigDataCloud Reverse Geocoding](https://www.bigdatacloud.com/geocoding-apis/free-reverse-geocoding-to-city-api) |

None of these require an API key, so the app works out of the box. All calls are
isolated in `src/services/`, never called directly from a component.

## Screenshots

> Run the app locally with `npm run dev` to see it live — light mode, dark mode,
> and the mobile layout all adapt automatically.

## Installation

```bash
git clone <your-repo-url>
cd weather-app
npm install
```

## Environment Variables

No API key is required. An optional override lives in `.env.example`:

```bash
cp .env.example .env
```

```
VITE_WEATHER_API_BASE_URL=https://api.open-meteo.com/v1/forecast
```

This exists to demonstrate the standard pattern for keeping API configuration out
of source code — if you ever swap in a key-based provider, this is where the key
would go (never hard-coded in a component).

## Running the Project

```bash
npm run dev      # start the local dev server
npm run build     # production build (outputs to dist/)
npm run preview   # preview the production build locally
npm run lint      # run oxlint
```

## Project Structure

```
src/
├── components/         # Presentational, reusable UI pieces
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── CurrentWeather.jsx
│   ├── WeatherDetails.jsx
│   ├── HourlyForecast.jsx
│   ├── DailyForecast.jsx
│   ├── WeatherChart.jsx
│   ├── RecentSearches.jsx
│   ├── FavoriteLocations.jsx
│   ├── Loading.jsx
│   └── ErrorMessage.jsx
├── pages/
│   └── Dashboard.jsx    # Composes components + owns page-level state
├── hooks/
│   ├── useWeather.js     # Fetch lifecycle: idle/loading/success/error
│   ├── useGeolocation.js # Wraps navigator.geolocation + reverse geocoding
│   └── useLocalStorage.js
├── services/
│   ├── weatherApi.js     # Open-Meteo forecast calls + response normalization
│   └── geocodingApi.js   # Forward + reverse geocoding calls
├── utils/
│   ├── weatherUtils.js   # WMO weather-code → label/icon/theme mapping
│   └── formatters.js     # Temperature, time, date, wind, visibility formatting
├── App.jsx
├── main.jsx
└── index.css
```

## How It Works

1. **Search** — `SearchBar` debounces keystrokes and calls
   `services/geocodingApi.searchLocations`, which hits Open-Meteo's geocoding
   endpoint and returns matching places with coordinates.
2. **Fetch weather** — selecting a place (or clicking "My Location") calls
   `useWeather().loadWeather(location)`, which calls
   `services/weatherApi.fetchWeatherData(lat, lon)`. The raw API response is
   normalized into a flat `{ current, today, hourly, daily }` shape so
   components don't need to know about Open-Meteo's response format.
3. **Render** — `Dashboard.jsx` switches between an idle state, skeleton
   loaders, an error message, or the full weather layout based on
   `useWeather`'s `status`.
4. **Units** — all values are fetched once in metric and converted for
   display in `utils/formatters.js`, so toggling °C/°F never triggers a
   re-fetch.
5. **Persistence** — `useLocalStorage` is a drop-in replacement for
   `useState` that also syncs to `localStorage`, used for theme, unit,
   recent searches, and favorites.
6. **Weather-code mapping** — Open-Meteo returns numeric
   [WMO weather codes](https://open-meteo.com/en/docs), not text.
   `utils/weatherUtils.getWeatherInfo(code, isDay)` maps each code to a
   label, a Lucide icon, and a background theme.

## Future Improvements

- Add automated tests (Vitest + React Testing Library) for hooks and services
- Code-split Recharts so the initial bundle stays under 500 kB
- Add a map view for picking a location visually
- Support saving a custom "home" location as the default view
- Add air quality data (also available from Open-Meteo)

## Author

Built by Manisha Gaire as a portfolio project.
