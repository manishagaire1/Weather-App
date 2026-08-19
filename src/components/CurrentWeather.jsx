import { useState, useEffect } from "react";
import { Star, MapPin, RefreshCw, Droplet, WifiOff } from "lucide-react";
import { getWeatherInfo } from "../utils/weatherUtils";
import { formatTemperature, formatRelativeTime, getGreeting } from "../utils/formatters";
import WeatherIcon from "./WeatherIcon";
import WeatherSummary from "./WeatherSummary";

const THEME_CLASS = {
  sunny: "weather-sunny",
  cloudy: "weather-cloudy",
  rainy: "weather-rainy",
  snowy: "weather-snowy",
  storm: "weather-storm",
  night: "weather-night",
};

/**
 * The hero card: location, current temperature, condition, today's high/low,
 * rain chance, and a plain-language summary. Everything a user needs for the
 * "5-second glance" lives here, before any secondary detail.
 */
function CurrentWeather({ location, weather, unit, isFavorite, onToggleFavorite, userName, lastUpdated, onRefresh, isRefreshing, isOnline = true }) {
  const { current, today } = weather;
  const { label, theme } = getWeatherInfo(current.weatherCode, current.isDay);
  const placeLabel = [location.name, location.admin1, location.country].filter(Boolean);
  const greeting = getGreeting(current.time);

  // Re-render periodically so "Updated 2m ago" keeps advancing without a refresh.
  const [, forceTick] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => forceTick((n) => n + 1), 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      aria-label="Current weather"
      className={`rounded-3xl p-6 sm:p-8 text-white shadow-lg ${THEME_CLASS[theme]} animate-fade-in`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-white/90">
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            <h1 className="text-lg font-medium">
              {placeLabel[0]}
              {placeLabel.length > 1 && (
                <span className="text-white/70">, {placeLabel.slice(1).join(", ")}</span>
              )}
            </h1>
          </div>
          <p className="text-sm text-white/70 mt-0.5">
            {greeting}
            {userName ? `, ${userName}` : ""}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
          className="rounded-full p-1.5 text-white/90 hover:bg-white/15 transition-colors focus-visible:outline-2 focus-visible:outline-white shrink-0"
        >
          <Star className={`w-5 h-5 ${isFavorite ? "fill-white" : ""}`} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="text-6xl sm:text-7xl font-semibold tracking-tight">
            {formatTemperature(current.temperature, unit)}
          </p>
          <p className="mt-1 text-white/90 font-medium">{label}</p>
        </div>
        <WeatherIcon
          code={current.weatherCode}
          isDay={current.isDay}
          className="w-20 h-20 sm:w-24 sm:h-24 text-white drop-shadow"
          strokeWidth={1.5}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/90">
        <span>Feels like {formatTemperature(current.feelsLike, unit)}</span>
        <span aria-hidden="true">•</span>
        <span>
          H {formatTemperature(today.maxTemp, unit)} / L {formatTemperature(today.minTemp, unit)}
        </span>
        <span aria-hidden="true">•</span>
        <span className="flex items-center gap-1">
          <Droplet className="w-3.5 h-3.5" aria-hidden="true" />
          {today.precipitationProbability}% chance of rain
        </span>
      </div>

      <div className="mt-4 pt-4 border-t border-white/20">
        <WeatherSummary weather={weather} />
      </div>

      {lastUpdated && (
        <div className="mt-4 flex items-center justify-between text-xs text-white/60">
          <span className="flex items-center gap-1.5">
            {!isOnline && <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />}
            {isOnline ? formatRelativeTime(lastUpdated) : "Offline — showing cached data"}
          </span>
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing || !isOnline}
            aria-label="Refresh weather"
            className="flex items-center gap-1 rounded-full px-2 py-1 hover:bg-white/15 disabled:opacity-60 transition-colors focus-visible:outline-2 focus-visible:outline-white"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} aria-hidden="true" />
            Refresh
          </button>
        </div>
      )}
    </section>
  );
}

export default CurrentWeather;
