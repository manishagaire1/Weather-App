/**
 * Geocoding service — converts a place name to coordinates, and coordinates
 * back to a readable place name. Both providers used here are free and
 * require no API key, so there is nothing to store in .env for this layer.
 */

const GEOCODING_BASE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const REVERSE_GEOCODING_BASE_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client";

/** Thrown for geocoding failures so callers can show friendly, specific messages. */
export class GeocodingError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "GeocodingError";
    this.code = code; // "not_found" | "network" | "unknown"
  }
}

/**
 * Searches for locations matching a free-text query (city, town, or country).
 * Returns an array of { name, country, admin1, latitude, longitude, timezone }.
 * Pass `signal` so a caller can cancel a stale in-flight request (e.g. the
 * user kept typing after this search was fired).
 */
export async function searchLocations(query, { signal } = {}) {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const url = `${GEOCODING_BASE_URL}?name=${encodeURIComponent(trimmed)}&count=8&language=en&format=json`;

  let response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new GeocodingError("Please check your internet connection.", "network");
  }

  if (!response.ok) {
    throw new GeocodingError("Unable to search for this location right now.", "unknown");
  }

  const data = await response.json();
  const results = data.results ?? [];

  if (results.length === 0) {
    throw new GeocodingError(`Unable to find "${trimmed}". Try a different spelling.`, "not_found");
  }

  return results.map((result) => ({
    name: result.name,
    country: result.country ?? "",
    admin1: result.admin1 ?? "",
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone,
  }));
}

/**
 * Converts coordinates (e.g. from the browser's Geolocation API) into a
 * readable "City, Country" label for display.
 */
export async function reverseGeocode(latitude, longitude) {
  const url = `${REVERSE_GEOCODING_BASE_URL}?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;

  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new GeocodingError("Please check your internet connection.", "network");
  }

  if (!response.ok) {
    throw new GeocodingError("Unable to determine your location name.", "unknown");
  }

  const data = await response.json();
  const name = data.city || data.locality || data.principalSubdivision || "Current Location";
  const country = getShortCountryName(data.countryCode) || data.countryName || "";

  return { name, country, latitude, longitude };
}

/**
 * BigDataCloud returns formal ISO country names (e.g. "United Kingdom of
 * Great Britain and Northern Ireland (the)"). Intl.DisplayNames — built
 * into every modern browser — converts the ISO code to the common English
 * name (e.g. "United Kingdom") instead.
 */
function getShortCountryName(countryCode) {
  if (!countryCode) return null;
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(countryCode);
  } catch {
    return null;
  }
}
