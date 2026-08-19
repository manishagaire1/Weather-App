import { Star, MapPin } from "lucide-react";
import { getWeatherInfo } from "../utils/weatherUtils";
import { formatTemperature, formatUpdatedAt } from "../utils/formatters";

const THEME_CLASS = {
  sunny: "weather-sunny",
  cloudy: "weather-cloudy",
  rainy: "weather-rainy",
  snowy: "weather-snowy",
  storm: "weather-storm",
  night: "weather-night",
};

/**
 * The main hero card: location, current temperature, condition, and today's
 * high/low. Background gradient swaps based on the current condition.
 */
function CurrentWeather({ location, weather, unit, isFavorite, onToggleFavorite }) {
  const { current, today } = weather;
  const { label, Icon, theme } = getWeatherInfo(current.weatherCode, current.isDay);
  const placeLabel = [location.name, location.admin1, location.country].filter(Boolean);

  return (
    <section
      aria-label="Current weather"
      className={`rounded-3xl p-6 sm:p-8 text-white shadow-lg ${THEME_CLASS[theme]} animate-fade-in`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-1.5 text-white/90">
          <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
          <h1 className="text-lg font-medium">
            {placeLabel[0]}
            {placeLabel.length > 1 && (
              <span className="text-white/70">, {placeLabel.slice(1).join(", ")}</span>
            )}
          </h1>
        </div>

        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
          className="rounded-full p-1.5 text-white/90 hover:bg-white/15 transition-colors focus-visible:outline-2 focus-visible:outline-white"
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
        <Icon className="w-20 h-20 sm:w-24 sm:h-24 text-white drop-shadow" aria-hidden="true" strokeWidth={1.5} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/90">
        <span>Feels like {formatTemperature(current.feelsLike, unit)}</span>
        <span aria-hidden="true">•</span>
        <span>
          H {formatTemperature(today.maxTemp, unit)} / L {formatTemperature(today.minTemp, unit)}
        </span>
        <span aria-hidden="true">•</span>
        <span>Updated {formatUpdatedAt(new Date())}</span>
      </div>
    </section>
  );
}

export default CurrentWeather;
