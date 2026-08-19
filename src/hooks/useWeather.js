import { useState, useCallback, useRef } from "react";
import { fetchWeatherData, WeatherApiError } from "../services/weatherApi";

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

function cacheKey(location) {
  return `${location.latitude.toFixed(2)},${location.longitude.toFixed(2)}`;
}

/**
 * Owns the loading/error/data lifecycle for weather requests, so pages just
 * call loadWeather(location) and render whichever state is active.
 *
 * A few things worth knowing:
 * - A short in-memory cache means re-selecting a favorite/recent location
 *   you just viewed doesn't always trigger a new network request.
 * - Every call aborts whichever request came before it, so quickly picking
 *   Tokyo then Fukuoka can never have Tokyo's slower response overwrite
 *   Fukuoka's on screen.
 * - `refresh()` (force=true) is only ever called once data is already on
 *   screen, so it shows a small `isRefreshing` spinner instead of tearing
 *   down to a full skeleton like the initial load does.
 */
export function useWeather() {
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const cacheRef = useRef(new Map());
  const abortControllerRef = useRef(null);

  const loadWeather = useCallback(async (loc, { force = false } = {}) => {
    abortControllerRef.current?.abort();

    const key = cacheKey(loc);
    const cached = cacheRef.current.get(key);
    const isFresh = cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS;

    if (!force && isFresh) {
      setWeather(cached.data);
      setLocation(loc);
      setLastUpdated(new Date(cached.fetchedAt));
      setStatus("success");
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    if (force) {
      setIsRefreshing(true);
    } else {
      setStatus("loading");
    }
    setErrorMessage("");

    try {
      const data = await fetchWeatherData(loc.latitude, loc.longitude, { signal: controller.signal });
      const fetchedAt = Date.now();
      cacheRef.current.set(key, { data, fetchedAt });
      setWeather(data);
      setLocation(loc);
      setLastUpdated(new Date(fetchedAt));
      setStatus("success");
    } catch (error) {
      if (error.name === "AbortError") return; // superseded by a newer request
      if (!force) {
        const message = error instanceof WeatherApiError
          ? error.message
          : "Unable to load weather data. Please try again.";
        setErrorMessage(message);
        setStatus("error");
      }
      // A failed background refresh silently keeps the last good data visible.
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const refresh = useCallback(() => {
    if (location) loadWeather(location, { force: true });
  }, [location, loadWeather]);

  return { location, weather, status, errorMessage, lastUpdated, isRefreshing, loadWeather, refresh };
}
