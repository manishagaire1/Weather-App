import { getWeatherSummary } from "../utils/weatherSummary";

/** One-line, data-driven summary of the day — the "5-second glance" payoff. */
function WeatherSummary({ weather }) {
  return <p className="text-sm text-white/90">{getWeatherSummary(weather)}</p>;
}

export default WeatherSummary;
