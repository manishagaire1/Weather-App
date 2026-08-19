/**
 * Weather service — all direct calls to the Open-Meteo Forecast API live here,
 * kept separate from UI components. Open-Meteo is free and requires no API
 * key, but the base URL is still read from an environment variable so the
 * project follows the same pattern a key-based API would use.
 */

const WEATHER_BASE_URL = import.meta.env.VITE_WEATHER_API_BASE_URL || "https://api.open-meteo.com/v1/forecast";

const CURRENT_FIELDS = [
  "temperature_2m",
  "relative_humidity_2m",
  "apparent_temperature",
  "is_day",
  "precipitation",
  "weather_code",
  "cloud_cover",
  "pressure_msl",
  "wind_speed_10m",
  "wind_direction_10m",
].join(",");

const HOURLY_FIELDS = [
  "temperature_2m",
  "weather_code",
  "precipitation_probability",
  "is_day",
  "visibility",
].join(",");

const DAILY_FIELDS = [
  "weather_code",
  "temperature_2m_max",
  "temperature_2m_min",
  "sunrise",
  "sunset",
  "precipitation_probability_max",
  "uv_index_max",
].join(",");

/** Thrown for weather-fetch failures so callers can show friendly, specific messages. */
export class WeatherApiError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "WeatherApiError";
    this.code = code; // "network" | "unknown"
  }
}

/**
 * Fetches current conditions, a 24h hourly forecast, and a 7-day daily
 * forecast for the given coordinates, normalized into a flat shape the UI
 * components can consume directly. Pass `signal` (from an AbortController)
 * so a caller can cancel a stale in-flight request.
 */
export async function fetchWeatherData(latitude, longitude, { signal } = {}) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: CURRENT_FIELDS,
    hourly: HOURLY_FIELDS,
    daily: DAILY_FIELDS,
    timezone: "auto",
    forecast_days: "8",
  });

  let response;
  try {
    response = await fetch(`${WEATHER_BASE_URL}?${params.toString()}`, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new WeatherApiError("Please check your internet connection.", "network");
  }

  if (!response.ok) {
    throw new WeatherApiError("Unable to load weather data. Please try again.", "unknown");
  }

  const data = await response.json();
  return normalizeWeatherData(data);
}

function normalizeWeatherData(raw) {
  const nowHourIso = new Date().toISOString().slice(0, 13);

  const hourly = raw.hourly.time.map((time, index) => ({
    time,
    temperature: raw.hourly.temperature_2m[index],
    weatherCode: raw.hourly.weather_code[index],
    precipitationProbability: raw.hourly.precipitation_probability[index],
    isDay: raw.hourly.is_day[index],
    visibility: raw.hourly.visibility[index],
  }));

  // Start the 24h strip from the current hour rather than midnight.
  const currentHourIndex = hourly.findIndex((h) => h.time.slice(0, 13) === nowHourIso);
  const hourlyForecast = hourly.slice(Math.max(currentHourIndex, 0), Math.max(currentHourIndex, 0) + 24);

  const daily = raw.daily.time.map((date, index) => ({
    date,
    weatherCode: raw.daily.weather_code[index],
    maxTemp: raw.daily.temperature_2m_max[index],
    minTemp: raw.daily.temperature_2m_min[index],
    sunrise: raw.daily.sunrise[index],
    sunset: raw.daily.sunset[index],
    precipitationProbability: raw.daily.precipitation_probability_max[index],
    uvIndex: raw.daily.uv_index_max[index],
  }));

  // Visibility isn't in the "current" block on Open-Meteo, so borrow the
  // current hour's value from the hourly series.
  const currentVisibility = hourly[Math.max(currentHourIndex, 0)]?.visibility ?? null;

  return {
    timezone: raw.timezone,
    current: {
      temperature: raw.current.temperature_2m,
      feelsLike: raw.current.apparent_temperature,
      humidity: raw.current.relative_humidity_2m,
      isDay: raw.current.is_day,
      precipitation: raw.current.precipitation,
      weatherCode: raw.current.weather_code,
      cloudCover: raw.current.cloud_cover,
      pressure: raw.current.pressure_msl,
      windSpeed: raw.current.wind_speed_10m,
      windDirection: raw.current.wind_direction_10m,
      visibility: currentVisibility,
      time: raw.current.time,
    },
    today: daily[0],
    hourly: hourlyForecast,
    daily,
  };
}
