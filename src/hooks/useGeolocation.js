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
          setErrorMessage(describeGeolocationError(error));
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 5 * 60 * 1000 }
      );
    });
  }, []);

  return { locate, status, errorMessage };
}

/** Turns a GeolocationPositionError into a message that tells the user what to actually do. */
function describeGeolocationError(error) {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      return "Location permission was denied. Enable it in your browser's site settings, or search for a city instead.";
    case error.POSITION_UNAVAILABLE:
      return "Your device couldn't determine a location. Check that Location Services are turned on for your browser, or search for a city instead.";
    case error.TIMEOUT:
      return "Location lookup timed out. Please try again, or search for a city instead.";
    default:
      return "Unable to access your location. Please search for a city instead.";
  }
}
