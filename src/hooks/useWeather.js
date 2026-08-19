import { useState, useCallback } from "react";
import { fetchWeatherData, WeatherApiError } from "../services/weatherApi";

/**
 * Owns the loading/error/data lifecycle for weather requests, so pages just
 * call loadWeather(location) and render whichever state is active.
 */
export function useWeather() {
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");

  const loadWeather = useCallback(async (loc) => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const data = await fetchWeatherData(loc.latitude, loc.longitude);
      setWeather(data);
      setLocation(loc);
      setStatus("success");
    } catch (error) {
      const message = error instanceof WeatherApiError
        ? error.message
        : "Unable to load weather data. Please try again.";
      setErrorMessage(message);
      setStatus("error");
    }
  }, []);

  return { location, weather, status, errorMessage, loadWeather };
}
