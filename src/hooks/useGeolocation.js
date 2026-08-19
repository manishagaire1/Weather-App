import { useState, useCallback } from "react";
import { reverseGeocode, GeocodingError } from "../services/geocodingApi";

/**
 * Wraps the browser Geolocation API. Permission is only requested when
 * `locate()` is called (e.g. from a "Use My Location" button click), never
 * automatically on mount.
 */
export function useGeolocation() {
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "error"
  const [errorMessage, setErrorMessage] = useState("");

  const locate = useCallback(() => {
    return new Promise((resolve) => {
      if (!("geolocation" in navigator)) {
        setStatus("error");
        setErrorMessage("Your browser does not support location access.");
        resolve(null);
        return;
      }

      setStatus("loading");
      setErrorMessage("");

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const place = await reverseGeocode(latitude, longitude);
            setStatus("idle");
            resolve(place);
          } catch (error) {
            setStatus("error");
            setErrorMessage(
              error instanceof GeocodingError ? error.message : "Unable to determine your location."
            );
            resolve(null);
          }
        },
        (error) => {
          setStatus("error");
          setErrorMessage(
            error.code === error.PERMISSION_DENIED
              ? "Location permission was denied. Please search for a city instead."
              : "Unable to access your location. Please search for a city instead."
          );
          resolve(null);
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 5 * 60 * 1000 }
      );
    });
  }, []);

  return { locate, status, errorMessage };
}
